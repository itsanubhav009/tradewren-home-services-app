import { router } from 'expo-router'
import Head from 'expo-router/head'
import { Pressable } from 'react-native'
import { View } from '@tamagui/core'
import { XStack, YStack } from '@tamagui/stacks'
import { Avatar, Button, Card, Footer, H1, Muted, Screen, T, colors } from '@/components/ui'
import { providerById, statusLabel, usd } from '@/lib/data'
import { useStore } from '@/lib/store'

export default function Bookings() {
  const hydrated = useStore((s) => s.hydrated)
  const bookings = useStore((s) => s.bookings)
  return (
    <Screen>
      <Head><title>Your bookings · Tradewren</title></Head>
      <H1>Bookings</H1>
      {!hydrated ? <Muted marginTop={8}>Loading…</Muted> : bookings.length === 0 ? (
        <Card marginTop={16} gap={10} testID="no-bookings">
          <T fontWeight="700">No bookings yet</T>
          <Muted>Book a sample job and it shows up here with live status.</Muted>
          <Button label="Find a pro" onPress={() => router.push('/home')} />
        </Card>
      ) : (
        <YStack marginTop={16} gap={10} testID="booking-list">
          {bookings.map((b) => {
            const p = providerById(b.providerId)
            const done = b.status === 'complete'
            return (
              <Pressable key={b.id} accessibilityRole="link" onPress={() => router.push({ pathname: done ? '/complete' : '/tracking', params: { id: b.id } })}>
                <Card flexDirection="row" alignItems="center" gap={12}>
                  {p && <Avatar initials={p.initials} tone={p.tone} size={46} />}
                  <YStack flex={1} gap={2}>
                    <T fontWeight="700" numberOfLines={1}>{b.serviceName}</T>
                    <Muted fontSize={14}>{b.day} · {b.window}</Muted>
                    <XStack marginTop={4}><View paddingHorizontal={9} paddingVertical={3} borderRadius={999} backgroundColor={done ? colors.greenSoft : colors.orangeSoft}><T fontSize={12} lineHeight="16px" fontWeight="700" color={done ? colors.green : colors.rust}>{statusLabel[b.status]}{b.rating ? ` · rated ${b.rating}/5` : ''}</T></View></XStack>
                  </YStack>
                  <T fontWeight="700">{usd(b.price)}</T>
                </Card>
              </Pressable>
            )
          })}
        </YStack>
      )}
      <Footer />
    </Screen>
  )
}
