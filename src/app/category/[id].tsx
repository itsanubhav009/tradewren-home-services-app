import { Link, useLocalSearchParams } from 'expo-router'
import Head from 'expo-router/head'
import { useState } from 'react'
import { Pressable } from 'react-native'
import { XStack, YStack } from '@tamagui/stacks'
import { Avatar, Badge, Card, Footer, H1, Muted, Screen, T, TopBar, colors } from '@/components/ui'
import { Icon } from '@/components/icons'
import { categories, categoryById, fromPrice, providers, usd } from '@/lib/data'

export async function generateStaticParams() {
  return categories.map((c) => ({ id: c.id }))
}

type Sort = 'soonest' | 'price'

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>()
  const cat = categoryById(id)
  const [sort, setSort] = useState<Sort>('soonest')
  const [insuredOnly, setInsuredOnly] = useState(false)
  if (!cat) return <Screen><TopBar /><H1>Category not found</H1></Screen>
  const order = (n: string) => (n.startsWith('Within') ? 0 : n.startsWith('Today') ? 1 : n.startsWith('Tomorrow') ? 2 : 3)
  const list = providers
    .filter((p) => p.category === cat.id && (!insuredOnly || p.insured))
    .sort((a, b) => (sort === 'price' ? fromPrice(a) - fromPrice(b) : order(a.next) - order(b.next)))
  const chip = (on: boolean) => ({ minHeight: 44, paddingHorizontal: 14, borderRadius: 999, justifyContent: 'center' as const, borderWidth: 2, borderColor: colors.charcoal, backgroundColor: on ? colors.charcoal : 'transparent' })
  return (
    <Screen>
      <Head><title>{`${cat.name} near you · Tradewren`}</title></Head>
      <TopBar />
      <H1>{cat.name}</H1>
      <Muted marginTop={4}>{cat.blurb}. Prices are fixed before you book.</Muted>
      <XStack gap={8} marginTop={16} flexWrap="wrap">
        <Pressable accessibilityRole="button" accessibilityState={{ selected: sort === 'soonest' }} onPress={() => setSort('soonest')} style={chip(sort === 'soonest')} testID="sort-soonest"><T fontWeight="600" fontSize={14} color={sort === 'soonest' ? colors.cream : colors.charcoal}>Soonest</T></Pressable>
        <Pressable accessibilityRole="button" accessibilityState={{ selected: sort === 'price' }} onPress={() => setSort('price')} style={chip(sort === 'price')} testID="sort-price"><T fontWeight="600" fontSize={14} color={sort === 'price' ? colors.cream : colors.charcoal}>Lowest price</T></Pressable>
        <Pressable accessibilityRole="switch" accessibilityState={{ checked: insuredOnly }} onPress={() => setInsuredOnly((v) => !v)} style={chip(insuredOnly)} testID="insured-only"><T fontWeight="600" fontSize={14} color={insuredOnly ? colors.cream : colors.charcoal}>Insured only</T></Pressable>
      </XStack>
      <YStack marginTop={16} gap={12} testID="provider-list">
        {list.length === 0 && <Card><T>No insured pros in this category yet. Turn off the filter to see everyone.</T></Card>}
        {list.map((p) => (
          <Link key={p.id} href={`/provider/${p.id}`} asChild>
            <Pressable accessibilityRole="link" testID={`provider-${p.id}`}>
              <Card gap={12}>
                <XStack gap={12} alignItems="center">
                  <Avatar initials={p.initials} tone={p.tone} />
                  <YStack flex={1}>
                    <T fontWeight="700" fontSize={17}>{p.name}</T>
                    <Muted fontSize={14}>{p.area} · {p.years} yrs · team of {p.team}</Muted>
                  </YStack>
                </XStack>
                <XStack gap={6} flexWrap="wrap">{p.verified && <Badge kind="verified" />}{p.insured && <Badge kind="insured" />}</XStack>
                <XStack justifyContent="space-between" alignItems="flex-end" borderTopWidth={1} borderColor={colors.line} paddingTop={12}>
                  <XStack gap={6} alignItems="center"><Icon name="clock" size={18} color={colors.rust} /><T fontSize={14} fontWeight="600">Next: {p.next}</T></XStack>
                  <YStack alignItems="flex-end"><Muted fontSize={12} lineHeight="14px">upfront from</Muted><T fontWeight="700" fontSize={20}>{usd(fromPrice(p))}</T></YStack>
                </XStack>
              </Card>
            </Pressable>
          </Link>
        ))}
      </YStack>
      <Footer />
    </Screen>
  )
}
