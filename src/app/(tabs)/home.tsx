import { Link, router } from 'expo-router'
import Head from 'expo-router/head'
import { useState } from 'react'
import { Pressable, TextInput } from 'react-native'
import { View } from '@tamagui/core'
import { XStack, YStack } from '@tamagui/stacks'
import { Avatar, Badge, Card, Eyebrow, Footer, H1, H2, Muted, Screen, T, colors } from '@/components/ui'
import { CategoryIcon, Icon, Logo } from '@/components/icons'
import { categories, fromPrice, providers, usd } from '@/lib/data'
import { Deferred } from '@/components/deferred'
import { useStore } from '@/lib/store'

export default function Home() {
  const [q, setQ] = useState('')
  const active = useStore((s) => s.bookings.find((b) => b.status !== 'complete'))
  const query = q.trim().toLowerCase()
  const results = query
    ? providers.flatMap((p) => p.services.filter((s) => `${s.name} ${p.name} ${p.category}`.toLowerCase().includes(query)).map((s) => ({ p, s })))
    : []
  return (
    <Screen>
      <Head><title>Home · Tradewren</title></Head>
      <XStack alignItems="center" justifyContent="space-between" marginBottom={14}>
        <XStack alignItems="center" gap={10}><Logo size={30} /><T fontWeight="700" fontSize={18}>Tradewren</T></XStack>
        <T color={colors.muted} fontSize={14}>Austin, TX</T>
      </XStack>
      <H1>What needs fixing?</H1>
      <XStack marginTop={14} alignItems="center" gap={10} backgroundColor={colors.paper} borderRadius={16} borderWidth={2} borderColor={colors.charcoal} paddingHorizontal={14} minHeight={56}>
        <Icon name="search" />
        <TextInput value={q} onChangeText={setQ} placeholder="Try “drain”, “TV mount” or “deep clean”" placeholderTextColor={colors.muted} accessibilityLabel="Search services" style={{ flex: 1, fontSize: 16, fontFamily: 'SpaceGrotesk', color: colors.charcoal, minHeight: 52, outlineStyle: 'none' } as object} testID="search" />
      </XStack>

      {active && (
        <Pressable accessibilityRole="link" onPress={() => router.push({ pathname: '/tracking', params: { id: active.id } })} testID="active-booking">
          <Card marginTop={16} backgroundColor={colors.charcoal} borderColor={colors.charcoal} flexDirection="row" alignItems="center" gap={12}>
            <View width={10} height={10} borderRadius={5} backgroundColor={colors.orange} />
            <YStack flex={1}>
              <T color={colors.cream} fontWeight="700">{active.serviceName}</T>
              <T color={colors.cream} opacity={0.8} fontSize={14}>{active.day} · {active.window}</T>
            </YStack>
            <T color={colors.orange} fontWeight="700">Track</T>
          </Card>
        </Pressable>
      )}

      {query ? (
        <YStack marginTop={18} gap={10} testID="search-results">
          <Muted>{results.length ? `${results.length} matching service${results.length === 1 ? '' : 's'}` : 'No services match. Try a category below.'}</Muted>
          {results.map(({ p, s }) => (
            <Link key={p.id + s.id} href={`/provider/${p.id}`} asChild>
              <Pressable accessibilityRole="link">
                <Card flexDirection="row" alignItems="center" gap={12}>
                  <Avatar initials={p.initials} tone={p.tone} size={44} />
                  <YStack flex={1}><T fontWeight="600">{s.name}</T><Muted fontSize={14}>{p.name}</Muted></YStack>
                  <T fontWeight="700">{usd(s.price)}</T>
                </Card>
              </Pressable>
            </Link>
          ))}
        </YStack>
      ) : null}

      <H2 marginTop={26}>Categories</H2>
      <XStack flexWrap="wrap" marginTop={12} marginHorizontal={-5}>
        {categories.map((c) => (
          <View key={c.id} width="50%" padding={5}>
            <Link href={`/category/${c.id}`} asChild>
              <Pressable accessibilityRole="link" accessibilityLabel={`${c.name}: ${c.blurb}`} testID={`cat-${c.id}`}>
                <Card minHeight={112} gap={8} justifyContent="space-between">
                  <View width={44} height={44} borderRadius={12} backgroundColor={colors.orangeSoft} alignItems="center" justifyContent="center"><CategoryIcon id={c.id} size={24} color={colors.rust} /></View>
                  <YStack>
                    <T fontWeight="700">{c.name}</T>
                    <Muted fontSize={13} lineHeight="18px" numberOfLines={1}>{c.blurb}</Muted>
                  </YStack>
                </Card>
              </Pressable>
            </Link>
          </View>
        ))}
      </XStack>

      <Deferred>
      <Eyebrow marginTop={26}>Available today</Eyebrow>
      <YStack marginTop={10} gap={10}>
        {providers.filter((p) => p.next.startsWith('Today') || p.next.startsWith('Within')).slice(0, 4).map((p) => (
          <Link key={p.id} href={`/provider/${p.id}`} asChild>
            <Pressable accessibilityRole="link">
              <Card flexDirection="row" gap={12} alignItems="center">
                <Avatar initials={p.initials} tone={p.tone} size={48} />
                <YStack flex={1} gap={2}>
                  <T fontWeight="700" numberOfLines={1}>{p.name}</T>
                  <Muted fontSize={14}>Next: {p.next}</Muted>
                  <XStack gap={6} marginTop={4}>{p.verified && <Badge kind="verified" />}{p.insured && <Badge kind="insured" />}</XStack>
                </YStack>
                <YStack alignItems="flex-end"><Muted fontSize={12}>from</Muted><T fontWeight="700" fontSize={18}>{usd(fromPrice(p))}</T></YStack>
              </Card>
            </Pressable>
          </Link>
        ))}
      </YStack>
      <Footer />
      </Deferred>
    </Screen>
  )
}
