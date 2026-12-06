import AsyncStorage from '@react-native-async-storage/async-storage'
import { useSyncExternalStore } from 'react'
import { seedStaffJobs, type JobStatus, type StaffJob } from './data'

export type Booking = {
  id: string
  providerId: string
  serviceId: string
  serviceName: string
  price: number
  day: string
  window: string
  address: string
  notes: string
  status: JobStatus
  createdAt: number
  paidWith: 'demo' | 'stripe'
  rating?: number
  review?: string
}

type State = { hydrated: boolean; onboarded: boolean; bookings: Booking[]; staffStatus: Record<string, JobStatus> }
const KEY = 'tradewren.v1'
let state: State = { hydrated: false, onboarded: false, bookings: [], staffStatus: {} }
const listeners = new Set<() => void>()
const emit = () => listeners.forEach((l) => l())

function set(patch: Partial<State> | ((s: State) => Partial<State>)) {
  state = { ...state, ...(typeof patch === 'function' ? patch(state) : patch) }
  emit()
  const { hydrated: _h, ...persist } = state
  void AsyncStorage.setItem(KEY, JSON.stringify(persist)).catch(() => {})
}

let hydrating: Promise<void> | null = null
export function hydrate() {
  hydrating ??= AsyncStorage.getItem(KEY)
    .then((raw) => {
      const saved = raw ? (JSON.parse(raw) as Partial<State>) : {}
      state = { ...state, ...saved, hydrated: true }
      emit()
    })
    .catch(() => {
      state = { ...state, hydrated: true }
      emit()
    })
  return hydrating
}

const subscribe = (l: () => void) => {
  listeners.add(l)
  return () => listeners.delete(l)
}
const serverState: State = { hydrated: false, onboarded: false, bookings: [], staffStatus: {} }
export function useStore<T>(select: (s: State) => T): T {
  return useSyncExternalStore(subscribe, () => select(state), () => select(serverState))
}

export const actions = {
  finishOnboarding: () => set({ onboarded: true }),
  addBooking: (b: Omit<Booking, 'id' | 'createdAt' | 'status'>) => {
    const booking: Booking = { ...b, id: `bk-${Date.now().toString(36)}`, createdAt: Date.now(), status: 'confirmed' }
    set((s) => ({ bookings: [booking, ...s.bookings] }))
    return booking
  },
  setBookingStatus: (id: string, status: JobStatus) => set((s) => ({ bookings: s.bookings.map((b) => (b.id === id ? { ...b, status } : b)) })),
  rate: (id: string, rating: number, review: string) => set((s) => ({ bookings: s.bookings.map((b) => (b.id === id ? { ...b, rating, review } : b)) })),
  setStaffStatus: (jobId: string, status: JobStatus) => set((s) => ({ staffStatus: { ...s.staffStatus, [jobId]: status } })),
  reset: () => set({ onboarded: false, bookings: [], staffStatus: {} }),
}

/** Staff jobs = seeded jobs plus this device's customer bookings, so staff updates show up in tracking. */
export function useStaffJobs(): StaffJob[] {
  const bookings = useStore((s) => s.bookings)
  const overrides = useStore((s) => s.staffStatus)
  const fromBookings: StaffJob[] = bookings.map((b) => ({ id: b.id, customer: 'You (demo booking)', initials: 'YO', area: b.address.split(',').at(-1)?.trim() || 'Austin', service: b.serviceName, providerId: b.providerId, window: b.window, day: b.day, price: b.price, notes: b.notes, status: b.status }))
  return [...fromBookings, ...seedStaffJobs.map((j) => ({ ...j, status: overrides[j.id] ?? j.status }))]
}
