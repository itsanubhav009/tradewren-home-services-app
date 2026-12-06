import { BottomSheetModal, BottomSheetView, BottomSheetBackdrop, type BottomSheetBackdropProps } from '@gorhom/bottom-sheet'
import { forwardRef, useCallback, useMemo, useState } from 'react'
import { Pressable } from 'react-native'
import { XStack, YStack } from '@tamagui/stacks'
import { Button, H2, Muted, T, colors } from './ui'
import { TIME_WINDOWS } from '@/lib/data'

export type Slot = { day: string; window: string }

/** Day labels are computed when the sheet opens (client only), never during static rendering. */
function nextDays(n: number) {
  const fmt = new Intl.DateTimeFormat('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
  return Array.from({ length: n }, (_, i) => {
    const d = new Date()
    d.setDate(d.getDate() + i)
    return { key: d.toISOString().slice(0, 10), label: i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : fmt.format(d).split(',')[0], sub: fmt.format(d).split(', ')[1] ?? '' }
  })
}

/** Fake but stable availability: some windows are taken, more so on the first day. */
const taken = (dayIndex: number, w: number) => (dayIndex * 7 + w * 3) % 5 === 0 || (dayIndex === 0 && w < 2)

export const TimeSheet = forwardRef<BottomSheetModal, { onConfirm: (s: Slot) => void; providerName: string }>(function TimeSheet({ onConfirm, providerName }, ref) {
  const days = useMemo(() => nextDays(6), [])
  const [day, setDay] = useState(0)
  const [win, setWin] = useState<number | null>(null)
  const backdrop = useCallback((p: BottomSheetBackdropProps) => <BottomSheetBackdrop {...p} appearsOnIndex={0} disappearsOnIndex={-1} opacity={0.5} />, [])
  return (
    <BottomSheetModal ref={ref} backdropComponent={backdrop} enableDynamicSizing backgroundStyle={{ backgroundColor: colors.cream, borderRadius: 28 }} handleIndicatorStyle={{ backgroundColor: colors.charcoal, width: 44 }}>
      <BottomSheetView>
        <YStack paddingHorizontal={20} paddingBottom={34} gap={14} maxWidth={640} width="100%" alignSelf="center" testID="time-sheet">
          <H2>Choose a time</H2>
          <Muted>{providerName} arrives within your two-hour window.</Muted>
          <XStack gap={8} flexWrap="wrap">
            {days.map((d, i) => (
              <Pressable key={d.key} accessibilityRole="button" accessibilityState={{ selected: day === i }} onPress={() => { setDay(i); setWin(null) }} style={{ minWidth: 76, minHeight: 60, borderRadius: 16, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 8, backgroundColor: day === i ? colors.charcoal : colors.paper, borderWidth: 1, borderColor: day === i ? colors.charcoal : colors.line }} testID={`day-${i}`}>
                <T fontWeight="700" fontSize={15} color={day === i ? colors.cream : colors.charcoal}>{d.label}</T>
                <T fontSize={12} lineHeight="15px" color={day === i ? colors.cream : colors.muted}>{d.sub}</T>
              </Pressable>
            ))}
          </XStack>
          <YStack gap={8}>
            {TIME_WINDOWS.map((w, k) => {
              const off = taken(day, k)
              const on = win === k
              return (
                <Pressable key={w} accessibilityRole="radio" accessibilityState={{ checked: on, disabled: off }} disabled={off} onPress={() => setWin(k)} style={{ minHeight: 56, borderRadius: 16, paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: on ? colors.orange : colors.paper, borderWidth: 2, borderColor: on ? colors.orange : colors.line, opacity: off ? 0.45 : 1 }} testID={`window-${k}`}>
                  <T fontWeight="700">{w}</T>
                  <T fontSize={14} color={on ? colors.charcoal : colors.muted}>{off ? 'Fully booked' : on ? 'Selected' : 'Available'}</T>
                </Pressable>
              )
            })}
          </YStack>
          <Button label={win == null ? 'Pick a window' : `Continue · ${days[day].label}, ${TIME_WINDOWS[win]}`} disabled={win == null} onPress={() => win != null && onConfirm({ day: days[day].label === 'Today' || days[day].label === 'Tomorrow' ? days[day].label : `${days[day].label} ${days[day].sub}`, window: TIME_WINDOWS[win] })} testID="continue-checkout" />
        </YStack>
      </BottomSheetView>
    </BottomSheetModal>
  )
})
