import { router } from 'expo-router'
import { Platform, Pressable, ScrollView, type PressableProps } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { Text, View, styled } from '@tamagui/core'
import { XStack, YStack } from '@tamagui/stacks'
import { colors } from '../../tamagui.config'
import { Icon } from './icons'

export { colors }

export const T = styled(Text, { fontFamily: '$body', color: colors.charcoal, fontSize: 16, lineHeight: "24px" })
export const H1 = styled(T, { render: 'h1', fontSize: 34, lineHeight: "38px", fontWeight: '700', letterSpacing: "-1px" })
export const H2 = styled(T, { render: 'h2', fontSize: 22, lineHeight: "28px", fontWeight: '700', letterSpacing: "-0.4px" })
export const H3 = styled(T, { render: 'h3', fontSize: 18, lineHeight: "24px", fontWeight: '600' })
export const Muted = styled(T, { color: colors.muted, fontSize: 15, lineHeight: "22px" })
export const Eyebrow = styled(T, { fontSize: 13, lineHeight: "16px", fontWeight: '600', letterSpacing: "1.2px", textTransform: 'uppercase', color: colors.rust })

export const Card = styled(YStack, { backgroundColor: colors.paper, borderRadius: 18, borderWidth: 1, borderColor: colors.line, padding: 16 })

type BtnProps = PressableProps & { label: string; variant?: 'primary' | 'dark' | 'ghost'; icon?: React.ReactNode; testID?: string; full?: boolean }
export function Button({ label, variant = 'primary', icon, full = true, disabled, ...rest }: BtnProps) {
  const bg = variant === 'primary' ? colors.orange : variant === 'dark' ? colors.charcoal : 'transparent'
  const fg = variant === 'dark' ? colors.cream : colors.charcoal
  return (
    <Pressable accessibilityRole="button" disabled={disabled} {...rest} style={({ pressed }) => ({ opacity: disabled ? 0.45 : pressed ? 0.85 : 1, transform: [{ scale: pressed ? 0.98 : 1 }], alignSelf: full ? 'stretch' : 'flex-start' })}>
      <XStack minHeight={56} paddingHorizontal={22} borderRadius={16} alignItems="center" justifyContent="center" gap={10} backgroundColor={bg} borderWidth={variant === 'ghost' ? 2 : 0} borderColor={colors.charcoal}>
        {icon}
        <T fontWeight="700" fontSize={17} color={fg}>{label}</T>
      </XStack>
    </Pressable>
  )
}

export function Badge({ kind }: { kind: 'verified' | 'insured' }) {
  const verified = kind === 'verified'
  return (
    <XStack alignItems="center" gap={5} paddingHorizontal={9} paddingVertical={4} borderRadius={999} backgroundColor={verified ? colors.greenSoft : colors.blueSoft}>
      <Icon name={verified ? 'badge' : 'shield'} size={14} color={verified ? colors.green : colors.blue} />
      <T fontSize={12} lineHeight="16px" fontWeight="700" color={verified ? colors.green : colors.blue}>{verified ? 'Verified' : 'Insured'}</T>
    </XStack>
  )
}

export function Avatar({ initials, tone, size = 52 }: { initials: string; tone: string; size?: number }) {
  return (
    <View width={size} height={size} borderRadius={size * 0.32} backgroundColor={tone} alignItems="center" justifyContent="center" aria-hidden>
      <T fontWeight="700" fontSize={size * 0.36} lineHeight={`${Math.round(size * 0.42)}px`}>{initials}</T>
    </View>
  )
}

/** Scrollable page with cream background and safe-area padding. */
export function Screen({ children, padded = true, bottomInset = 0 }: { children: React.ReactNode; padded?: boolean; bottomInset?: number }) {
  const insets = useSafeAreaInsets()
  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.cream }} contentContainerStyle={{ paddingTop: insets.top + 8, paddingBottom: insets.bottom + 32 + bottomInset, paddingHorizontal: padded ? 20 : 0, maxWidth: 640, width: '100%', alignSelf: 'center' }} keyboardShouldPersistTaps="handled">
      {children}
    </ScrollView>
  )
}

export function TopBar({ title, onBack }: { title?: string; onBack?: () => void }) {
  return (
    <XStack alignItems="center" gap={8} marginBottom={8} minHeight={52}>
      <Pressable accessibilityRole="button" accessibilityLabel="Go back" onPress={onBack ?? (() => (router.canGoBack() ? router.back() : router.replace('/home')))} style={{ width: 48, height: 48, borderRadius: 14, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.paper, borderWidth: 1, borderColor: colors.line }} testID="back">
        <Icon name="back" />
      </Pressable>
      {title ? <T fontWeight="600" fontSize={17} numberOfLines={1} flex={1}>{title}</T> : null}
    </XStack>
  )
}

export function Footer() {
  return (
    <YStack marginTop={28} gap={2} paddingTop={16} borderTopWidth={1} borderColor={colors.line}>
      <T fontSize={13} lineHeight="18px" color={colors.muted}>Tradewren is a Boolean Works product · booleanworks.com</T>
      <T fontSize={13} lineHeight="18px" color={colors.muted}>Demo app: businesses, people and payments are sample data.</T>
    </YStack>
  )
}

export const isWeb = Platform.OS === 'web'
