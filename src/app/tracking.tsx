import { router, useLocalSearchParams } from 'expo-router'
import Head from 'expo-router/head'
import { useEffect, useRef, useState } from 'react'
import { View } from '@tamagui/core'
import { XStack, YStack } from '@tamagui/stacks'
import { Avatar, Button, Card, H1, Muted, Screen, T, TopBar, colors } from '@/components/ui'
import { Icon } from '@/components/icons'
import { RouteMap } from '@/components/route-map'
import { providerById, statusFlow, statusLabel, usd } from '@/lib/data'
import { actions, useStore } from '@/lib/store'

const DRIVE_MS = 24_000 // demo: a 12-minute drive plays in 24 seconds
const ETA_MIN = 12

export default function Tracking() {
  const { id, paid } = useLocalSearchParams<{ id: string; paid?: string }>()
  const hydrated = useStore((s) => s.hydrated)
  const booking = useStore((s) => s.bookings.find((b) => b.id === id))
  const [progress, setProgress] = useState(0)
  const started = useRef<number | null>(null)
  const p = booking ? providerById(booking.providerId) : undefined

  // Demo: the pro sets off a few seconds after booking.
  useEffect(() => {
    if (booking?.status !== 'confirmed') return
    const t = setTimeout(() => actions.setBookingStatus(booking.id, 'on_the_way'), 2500)
    return () => clearTimeout(t)
  }, [booking?.status, booking?.id])

  // Animate the pin while on the way; arrive at the end of the route.
  useEffect(() => {
    if (booking?.status !== 'on_the_way') return
    let raf = 0
    started.current ??= Date.now()
    const tick = () => {
      const t = Math.min(1, (Date.now() - started.current!) / DRIVE_MS)
      setProgress(t)
      if (t >= 1) actions.setBookingStatus(booking.id, 'arrived')
      else raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [booking?.status, booking?.id, booking])

  if (!hydrated) return <Screen><TopBar /><Muted>Loading your booking…</Muted></Screen>
  if (!booking || !p) {
    return <Screen><TopBar /><H1>Booking not found</H1><Muted marginTop={8}>Bookings live on this device. Start a new one from Home.</Muted><YStack marginTop={16}><Button label="Go home" onPress={() => router.replace('/home')} /></YStack></Screen>
  }

  const stepIdx = statusFlow.indexOf(booking.status)
  // Once the pro has arrived (e.g. moved along from staff mode), the pin sits at the end of the route.
  const shown = stepIdx > statusFlow.indexOf('on_the_way') ? 1 : progress
  const eta = Math.max(1, Math.ceil(ETA_MIN * (1 - shown)))
  const headline = booking.status === 'confirmed' ? 'Booked. Your pro is getting ready.' : booking.status === 'on_the_way' ? `Arriving in ${eta} min` : booking.status === 'arrived' ? 'Your pro has arrived' : booking.status === 'in_progress' ? 'Work in progress' : 'Job complete'

  return (
    <Screen>
      <Head><title>Tracking · Tradewren</title></Head>
      <TopBar onBack={() => router.replace('/bookings')} />
      {paid && booking.status === 'confirmed' && (
        <XStack gap={8} alignItems="center" backgroundColor={colors.greenSoft} borderRadius={14} padding={12} marginBottom={12} testID="paid-banner">
          <Icon name="check" color={colors.green} /><T color={colors.green} fontWeight="700" flex={1}>Paid {usd(booking.price)}{paid === 'demo' ? ' (test mode)' : ''}. Confirmation sent.</T>
        </XStack>
      )}
      <H1 fontSize={30} lineHeight="34px" testID="tracking-headline" aria-live="polite">{headline}</H1>
      <Muted marginTop={4}>{booking.day} · {booking.window} · {booking.address}</Muted>
      <View marginTop={16}><RouteMap progress={shown} /></View>
      {booking.status === 'on_the_way' && (
        <View marginTop={12} height={8} borderRadius={4} backgroundColor={colors.cream2} accessibilityRole="progressbar" accessibilityValue={{ min: 0, max: 100, now: Math.round(progress * 100) }}>
          <View height={8} borderRadius={4} backgroundColor={colors.orange} width={`${Math.round(progress * 100)}%`} />
        </View>
      )}
      <Card marginTop={16} flexDirection="row" alignItems="center" gap={12}>
        <Avatar initials={p.initials} tone={p.tone} size={48} />
        <YStack flex={1}><T fontWeight="700">{p.name}</T><Muted fontSize={14}>{booking.serviceName}</Muted></YStack>
        <T fontWeight="700">{usd(booking.price)}</T>
      </Card>
      <YStack marginTop={16} gap={0} testID="status-steps">
        {statusFlow.map((st, i) => {
          const done = i <= stepIdx
          return (
            <XStack key={st} gap={12} alignItems="center" minHeight={44}>
              <View width={26} height={26} borderRadius={13} alignItems="center" justifyContent="center" backgroundColor={done ? colors.charcoal : colors.cream2} borderWidth={i === stepIdx ? 3 : 0} borderColor={colors.orange}>
                {done && <Icon name="check" size={14} color={colors.cream} />}
              </View>
              <T fontWeight={i === stepIdx ? '700' : '500'} color={done ? colors.charcoal : colors.muted}>{statusLabel[st]}</T>
            </XStack>
          )
        })}
      </YStack>
      <YStack marginTop={16} gap={10}>
        {booking.status === 'arrived' && <Button label="Simulate: work starts" variant="dark" onPress={() => actions.setBookingStatus(booking.id, 'in_progress')} testID="sim-start" />}
        {booking.status === 'in_progress' && <Button label="Simulate: job finished" variant="dark" onPress={() => actions.setBookingStatus(booking.id, 'complete')} testID="sim-finish" />}
        {booking.status === 'complete' && <Button label="Rate the job" onPress={() => router.push({ pathname: '/complete', params: { id: booking.id } })} testID="rate-job" />}
        <Muted fontSize={13}>Demo: the pro’s progress is simulated. In staff mode you can move this job along yourself.</Muted>
      </YStack>
    </Screen>
  )
}
