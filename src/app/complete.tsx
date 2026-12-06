import { router, useLocalSearchParams } from 'expo-router'
import Head from 'expo-router/head'
import { useState } from 'react'
import { Pressable, TextInput } from 'react-native'
import { View } from '@tamagui/core'
import { XStack, YStack } from '@tamagui/stacks'
import { Avatar, Button, Card, H1, H2, Muted, Screen, T, TopBar, colors } from '@/components/ui'
import { Icon } from '@/components/icons'
import { providerById, usd } from '@/lib/data'
import { actions, useStore } from '@/lib/store'

const labels = ['', 'Poor', 'Below par', 'Fine', 'Good', 'Excellent']

export default function Complete() {
  const { id } = useLocalSearchParams<{ id: string }>()
  const hydrated = useStore((s) => s.hydrated)
  const booking = useStore((s) => s.bookings.find((b) => b.id === id))
  const [stars, setStars] = useState(booking?.rating ?? 0)
  const [note, setNote] = useState(booking?.review ?? '')
  const [saved, setSaved] = useState(Boolean(booking?.rating))
  if (!hydrated) return <Screen><TopBar /><Muted>Loading…</Muted></Screen>
  const p = booking ? providerById(booking.providerId) : undefined
  if (!booking || !p) return <Screen><TopBar /><H1>Booking not found</H1></Screen>
  return (
    <Screen>
      <Head><title>Job complete · Tradewren</title></Head>
      <TopBar onBack={() => router.replace('/bookings')} />
      <View width={72} height={72} borderRadius={24} backgroundColor={colors.greenSoft} alignItems="center" justifyContent="center"><Icon name="check" size={38} color={colors.green} /></View>
      <H1 marginTop={14}>Job done.</H1>
      <Muted marginTop={4}>{booking.serviceName} with {p.name}</Muted>
      <Card marginTop={16} gap={8}>
        <XStack gap={12} alignItems="center"><Avatar initials={p.initials} tone={p.tone} size={44} /><T fontWeight="700" flex={1}>{p.name}</T></XStack>
        <XStack justifyContent="space-between"><Muted>Paid</Muted><T fontWeight="700">{usd(booking.price)}</T></XStack>
        <XStack justifyContent="space-between"><Muted>When</Muted><T>{booking.day} · {booking.window}</T></XStack>
        <XStack justifyContent="space-between"><Muted>Receipt</Muted><T fontSize={14}>#{booking.id.toUpperCase()}</T></XStack>
      </Card>
      {saved ? (
        <Card marginTop={20} gap={6} backgroundColor={colors.orangeSoft} borderColor={colors.orangeSoft} testID="rating-saved">
          <H2>Thanks for the feedback.</H2>
          <T>You rated this job {booking.rating ?? stars} out of 5. {p.name} sees your rating and note; nothing is published.</T>
        </Card>
      ) : (
        <YStack marginTop={22} gap={12}>
          <H2>How did it go?</H2>
          <XStack gap={6} accessibilityRole="radiogroup" accessibilityLabel="Rate the job">
            {[1, 2, 3, 4, 5].map((n) => (
              <Pressable key={n} accessibilityRole="radio" accessibilityState={{ checked: stars === n }} accessibilityLabel={`${n} star${n > 1 ? 's' : ''}: ${labels[n]}`} onPress={() => setStars(n)} style={{ width: 56, height: 56, alignItems: 'center', justifyContent: 'center', borderRadius: 16, backgroundColor: n <= stars ? colors.orange : colors.paper, borderWidth: 1, borderColor: n <= stars ? colors.orange : colors.line }} testID={`star-${n}`}>
                <Icon name={n <= stars ? 'starFill' : 'star'} size={26} color={colors.charcoal} />
              </Pressable>
            ))}
          </XStack>
          <T fontWeight="600" minHeight={24}>{labels[stars]}</T>
          <TextInput value={note} onChangeText={setNote} placeholder="Anything we should know? (optional)" placeholderTextColor={colors.muted} accessibilityLabel="Feedback note" multiline style={{ minHeight: 90, borderRadius: 14, borderWidth: 2, borderColor: colors.charcoal, backgroundColor: colors.paper, padding: 14, fontSize: 16, fontFamily: 'SpaceGrotesk', color: colors.charcoal, textAlignVertical: 'top' }} />
          <Button label="Send rating" disabled={!stars} onPress={() => { actions.rate(booking.id, stars, note); setSaved(true) }} testID="send-rating" />
        </YStack>
      )}
      <YStack marginTop={16}><Button label="Book another job" variant="ghost" onPress={() => router.replace('/home')} /></YStack>
    </Screen>
  )
}
