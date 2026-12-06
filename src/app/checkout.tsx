import { router, useLocalSearchParams } from 'expo-router'
import Head from 'expo-router/head'
import { useState } from 'react'
import { Platform, TextInput } from 'react-native'
import { XStack, YStack } from '@tamagui/stacks'
import { Avatar, Button, Card, Footer, H1, H2, Muted, Screen, T, TopBar, colors } from '@/components/ui'
import { Icon } from '@/components/icons'
import { providerById, usd } from '@/lib/data'
import { actions } from '@/lib/store'

const input = { minHeight: 54, borderRadius: 14, borderWidth: 2, borderColor: colors.charcoal, backgroundColor: colors.paper, paddingHorizontal: 14, fontSize: 16, fontFamily: 'SpaceGrotesk', color: colors.charcoal } as const

export default function Checkout() {
  const params = useLocalSearchParams<{ provider: string; service: string; day: string; window: string }>()
  const p = providerById(params.provider ?? '')
  const s = p?.services.find((x) => x.id === params.service)
  const [address, setAddress] = useState('Apt 4, Cherrywood, Austin')
  const [notes, setNotes] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  if (!p || !s) {
    return <Screen><TopBar /><H1>Nothing to check out</H1><Muted marginTop={8}>Pick a service first.</Muted><YStack marginTop={16}><Button label="Browse services" onPress={() => router.replace('/home')} /></YStack></Screen>
  }

  const pay = async () => {
    if (address.trim().length < 4) {
      setError('Add the address or area where the job is.')
      return
    }
    setBusy(true)
    setError(null)
    const booking = actions.addBooking({ providerId: p.id, serviceId: s.id, serviceName: s.name, price: s.price, day: params.day ?? 'Today', window: params.window ?? '', address, notes, paidWith: 'demo' })
    try {
      if (Platform.OS === 'web') {
        const res = await fetch('/api/checkout', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ provider: p.id, service: s.id, bookingId: booking.id }) })
        const data = res.ok ? ((await res.json()) as { mode: string; url?: string }) : { mode: 'demo' }
        if (data.mode === 'stripe' && data.url) {
          window.location.assign(data.url)
          return
        }
      }
    } catch {
      /* no payment function reachable (native dev or offline): fall back to the simulated test payment */
    }
    await new Promise((r) => setTimeout(r, 1100))
    router.replace({ pathname: '/tracking', params: { id: booking.id, paid: 'demo' } })
  }

  return (
    <Screen>
      <Head><title>Checkout · Tradewren</title></Head>
      <TopBar title="Checkout" />
      <Card gap={12}>
        <XStack gap={12} alignItems="center">
          <Avatar initials={p.initials} tone={p.tone} size={48} />
          <YStack flex={1}><T fontWeight="700">{s.name}</T><Muted fontSize={14}>{p.name}</Muted></YStack>
        </XStack>
        <XStack gap={8} alignItems="center"><Icon name="calendar" size={18} color={colors.rust} /><T fontWeight="600" testID="checkout-when">{params.day} · {params.window}</T></XStack>
        <YStack borderTopWidth={1} borderColor={colors.line} paddingTop={12} gap={6}>
          <XStack justifyContent="space-between"><Muted>Upfront price</Muted><T>{usd(s.price)}</T></XStack>
          <XStack justifyContent="space-between"><Muted>Call-out fee</Muted><T>$0</T></XStack>
          <XStack justifyContent="space-between"><T fontWeight="700">Total</T><T fontWeight="700" fontSize={20} testID="checkout-total">{usd(s.price)}</T></XStack>
        </YStack>
      </Card>

      <H2 marginTop={24}>Where’s the job?</H2>
      <YStack gap={6} marginTop={10}>
        <T fontSize={14} fontWeight="600" nativeID="address-label">Address or area</T>
        <TextInput aria-labelledby="address-label" value={address} onChangeText={setAddress} style={input} testID="address" />
        <T fontSize={14} fontWeight="600" nativeID="notes-label" marginTop={8}>Notes for the pro (optional)</T>
        <TextInput aria-labelledby="notes-label" value={notes} onChangeText={setNotes} placeholder="Gate code, parking, pets…" placeholderTextColor={colors.muted} style={[input, { minHeight: 80, paddingTop: 12, textAlignVertical: 'top' }]} multiline testID="notes" />
      </YStack>

      <H2 marginTop={24}>Payment</H2>
      <Card marginTop={10} gap={10}>
        <XStack gap={10} alignItems="center"><Icon name="card" color={colors.rust} /><T fontWeight="700">Card</T><T marginLeft="auto" fontSize={13} color={colors.muted}>Stripe test mode</T></XStack>
        <T fontSize={15} letterSpacing="1.5px">4242 4242 4242 4242</T>
        <XStack gap={16}><Muted fontSize={14}>12/34</Muted><Muted fontSize={14}>CVC 123</Muted></XStack>
        <Muted fontSize={13}>Demo: no real card is charged. With Stripe keys set, this opens Stripe Checkout in test mode.</Muted>
      </Card>
      {error && <T marginTop={12} color="#B42318" role="alert" testID="checkout-error">{error}</T>}
      <YStack marginTop={18}>
        <Button label={busy ? 'Processing…' : `Pay ${usd(s.price)} and book`} disabled={busy} onPress={pay} testID="pay" />
      </YStack>
      <Footer />
    </Screen>
  )
}
