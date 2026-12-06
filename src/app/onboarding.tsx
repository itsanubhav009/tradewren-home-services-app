import { router } from 'expo-router'
import Head from 'expo-router/head'
import { useRef, useState, type ComponentRef } from 'react'
import { Pressable, ScrollView as RNScrollView, type LayoutChangeEvent, type NativeScrollEvent, type NativeSyntheticEvent } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { View } from '@tamagui/core'
import { XStack, YStack } from '@tamagui/stacks'
import { Button, H1, Muted, T, colors } from '@/components/ui'
import { Icon } from '@/components/icons'
import { actions } from '@/lib/store'

const slides = [
  { icon: 'card', title: 'Know the price before anyone arrives.', body: 'Every service has a fixed, upfront price. Parts are quoted before work starts.', bg: colors.orange, fg: colors.charcoal },
  { icon: 'calendar', title: 'Pick a two-hour window that suits you.', body: 'Real availability from local, verified pros. Today, tomorrow or later in the week.', bg: colors.charcoal, fg: colors.cream },
  { icon: 'pin', title: 'Watch them on the way.', body: 'Live tracking with an ETA, then rate the job when it’s done.', bg: colors.cream2, fg: colors.charcoal },
] as const

export default function Onboarding() {
  // Fixed width for static rendering and hydration, then the measured width (avoids hydration mismatches).
  const [w, setW] = useState(390)
  const onLayout = (e: LayoutChangeEvent) => setW(Math.min(Math.round(e.nativeEvent.layout.width), 640))
  const insets = useSafeAreaInsets()
  const ref = useRef<ComponentRef<typeof RNScrollView>>(null)
  const [i, setI] = useState(0)
  const done = () => {
    actions.finishOnboarding()
    router.replace('/home')
  }
  const next = () => {
    if (i >= slides.length - 1) return done()
    const n = i + 1
    setI(n) // update immediately; scroll events keep it in sync for swipes
    ref.current?.scrollTo({ x: n * w, animated: true })
  }
  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => setI(Math.min(slides.length - 1, Math.round(e.nativeEvent.contentOffset.x / w)))
  const s = slides[i]
  return (
    <YStack flex={1} backgroundColor={s.bg} paddingTop={insets.top} paddingBottom={insets.bottom + 20} alignItems="center" onLayout={onLayout}>
      <Head><title>Welcome · Tradewren</title></Head>
      <XStack width={w} justifyContent="flex-end" paddingHorizontal={16}>
        <Pressable accessibilityRole="button" onPress={done} style={{ minHeight: 48, minWidth: 64, alignItems: 'center', justifyContent: 'center' }} testID="skip">
          <T fontWeight="700" color={s.fg}>Skip</T>
        </Pressable>
      </XStack>
      <View width={w} flex={1}>
        <RNScrollView ref={ref} horizontal pagingEnabled showsHorizontalScrollIndicator={false} onMomentumScrollEnd={onScroll}>
          {slides.map((sl) => (
            <YStack key={sl.title} width={w} paddingHorizontal={28} justifyContent="center" gap={18}>
              <View width={88} height={88} borderRadius={28} backgroundColor={sl.bg === colors.orange ? colors.charcoal : colors.orange} alignItems="center" justifyContent="center">
                <Icon name={sl.icon} size={42} color={sl.bg === colors.orange ? colors.orange : colors.charcoal} />
              </View>
              <H1 color={sl.fg} fontSize={38} lineHeight="42px">{sl.title}</H1>
              <Muted color={sl.fg} opacity={0.85} fontSize={18} lineHeight="27px">{sl.body}</Muted>
            </YStack>
          ))}
        </RNScrollView>
      </View>
      <YStack width={w} paddingHorizontal={24} gap={18}>
        <XStack gap={8} justifyContent="center" accessibilityLabel={`Step ${i + 1} of ${slides.length}`}>
          {slides.map((_, k) => <View key={k} height={8} width={k === i ? 28 : 8} borderRadius={4} backgroundColor={s.fg} opacity={k === i ? 1 : 0.3} />)}
        </XStack>
        <Button label={i === slides.length - 1 ? 'Get started' : 'Next'} variant={s.bg === colors.charcoal ? 'primary' : 'dark'} onPress={next} testID="onboarding-next" />
      </YStack>
    </YStack>
  )
}
