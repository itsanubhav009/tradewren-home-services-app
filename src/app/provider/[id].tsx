import { router, useLocalSearchParams } from 'expo-router'
import Head from 'expo-router/head'
import { lazy, Suspense, useState } from 'react'
import { Pressable, View as RNView } from 'react-native'
import { View } from '@tamagui/core'
import { XStack, YStack } from '@tamagui/stacks'
import { Avatar, Badge, Button, Card, Footer, H1, H2, Muted, Screen, T, TopBar, colors } from '@/components/ui'
import { Icon } from '@/components/icons'
import { categoryById, providerById, providers, usd } from '@/lib/data'
// The bottom sheet (and Reanimated + gesture-handler) loads only when someone picks a time.
const TimeSheetHost = lazy(() => import('@/components/time-sheet-host'))

export async function generateStaticParams() {
  return providers.map((p) => ({ id: p.id }))
}

export default function ProviderScreen() {
  const { id } = useLocalSearchParams<{ id: string }>()
  const p = providerById(id)
  const [service, setService] = useState(p?.services[0].id ?? '')
  const [sheetOpen, setSheetOpen] = useState(false)
  if (!p) return <Screen><TopBar /><H1>Provider not found</H1></Screen>
  const s = p.services.find((x) => x.id === service) ?? p.services[0]
  return (
    <>
      <Screen bottomInset={96}>
        <Head><title>{`${p.name} · Tradewren`}</title></Head>
        <TopBar />
        <XStack gap={14} alignItems="center">
          <Avatar initials={p.initials} tone={p.tone} size={68} />
          <YStack flex={1} gap={2}>
            <H1 fontSize={28} lineHeight="32px">{p.name}</H1>
            <Muted fontSize={14}>{categoryById(p.category)?.name} · {p.area}</Muted>
          </YStack>
        </XStack>
        <XStack gap={6} marginTop={14} flexWrap="wrap">{p.verified && <Badge kind="verified" />}{p.insured && <Badge kind="insured" />}</XStack>
        <XStack marginTop={16} gap={10}>
          {[[String(p.years), 'years trading'], [String(p.team), 'on the team'], [p.next.split(' · ')[0], 'next available']].map(([v, l]) => (
            <Card key={l} flex={1} padding={12} gap={2}><T fontWeight="700" fontSize={18} numberOfLines={1}>{v}</T><Muted fontSize={12} lineHeight="16px">{l}</Muted></Card>
          ))}
        </XStack>
        <T marginTop={16}>{p.about}</T>
        <YStack marginTop={12} gap={6}>
          {p.verified && <XStack gap={8} alignItems="center"><Icon name="badge" size={18} color={colors.green} /><Muted fontSize={14}>ID, licence and background check confirmed by Tradewren</Muted></XStack>}
          {p.insured && <XStack gap={8} alignItems="center"><Icon name="shield" size={18} color={colors.blue} /><Muted fontSize={14}>$1M general liability insurance on file</Muted></XStack>}
        </YStack>

        <H2 marginTop={24}>Services and prices</H2>
        <YStack marginTop={12} gap={10} role="radiogroup" aria-label="Services">
          {p.services.map((x) => {
            const on = x.id === s.id
            return (
              <Pressable key={x.id} role="radio" aria-checked={on} onPress={() => setService(x.id)} testID={`service-${x.id}`}>
                <Card borderWidth={2} borderColor={on ? colors.charcoal : colors.line} gap={6}>
                  <XStack justifyContent="space-between" alignItems="flex-start" gap={10}>
                    <T fontWeight="700" flex={1}>{x.name}</T>
                    <T fontWeight="700" fontSize={20}>{usd(x.price)}</T>
                  </XStack>
                  <Muted fontSize={14}>{x.duration} · {x.includes}</Muted>
                  {on && <XStack gap={6} alignItems="center"><View width={8} height={8} borderRadius={4} backgroundColor={colors.orange} /><T fontSize={13} fontWeight="700" color={colors.rust}>Selected</T></XStack>}
                </Card>
              </Pressable>
            )
          })}
        </YStack>
        <Muted fontSize={13} marginTop={10}>Upfront price for the job described. If more work is needed, you approve a new price before it starts.</Muted>
        <Footer />
      </Screen>
      {/* Plain RN View: Tamagui v3 merges left/right/bottom into one inset rule on web, which stretched this bar. */}
      <RNView style={{ position: 'absolute', left: 0, right: 0, bottom: 0, backgroundColor: colors.paper, borderTopWidth: 1, borderColor: colors.line, padding: 16 }}>
        <XStack maxWidth={600} width="100%" alignSelf="center" gap={12} alignItems="center">
          <YStack><Muted fontSize={12} lineHeight="14px">Total</Muted><T fontWeight="700" fontSize={22}>{usd(s.price)}</T></YStack>
          <View flex={1}><Button label="Choose a time" onPress={() => setSheetOpen(true)} testID="choose-time" /></View>
        </XStack>
      </RNView>
      {sheetOpen && (
        <Suspense fallback={null}>
          <TimeSheetHost providerName={p.name} onClose={() => setSheetOpen(false)} onConfirm={({ day, window }) => {
            setSheetOpen(false)
            router.push({ pathname: '/checkout', params: { provider: p.id, service: s.id, day, window } })
          }} />
        </Suspense>
      )}
    </>
  )
}
