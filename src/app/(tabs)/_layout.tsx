import { TabList, TabSlot, TabTrigger, Tabs, type TabTriggerSlotProps } from 'expo-router/ui'
import { forwardRef, type ComponentRef } from 'react'
import { Pressable } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { XStack, YStack } from '@tamagui/stacks'
import { T, colors } from '@/components/ui'
import { Icon } from '@/components/icons'

const TabButton = forwardRef<ComponentRef<typeof Pressable>, TabTriggerSlotProps & { icon: 'home' | 'calendar' | 'wrench'; label: string }>(function TabButton({ isFocused, icon, label, ...props }, ref) {
  return (
    <Pressable ref={ref} {...props} accessibilityRole="tab" accessibilityState={{ selected: isFocused }} style={{ flex: 1, minHeight: 60, alignItems: 'center', justifyContent: 'center' }} testID={`tab-${label.toLowerCase()}`}>
      <YStack alignItems="center" gap={3} paddingHorizontal={14} paddingVertical={6} borderRadius={14} backgroundColor={isFocused ? colors.orangeSoft : 'transparent'}>
        <Icon name={icon} size={22} color={isFocused ? colors.rust : colors.muted} />
        <T fontSize={12} lineHeight="14px" fontWeight={isFocused ? '700' : '500'} color={isFocused ? colors.rust : colors.muted}>{label}</T>
      </YStack>
    </Pressable>
  )
})

export default function TabsLayout() {
  const insets = useSafeAreaInsets()
  return (
    <Tabs>
      <TabSlot style={{ flex: 1 }} />
      <TabList asChild>
        <XStack backgroundColor={colors.paper} borderTopWidth={1} borderColor={colors.line} paddingBottom={insets.bottom} paddingHorizontal={8} justifyContent="center">
          <XStack width="100%" maxWidth={640} alignSelf="center">
            <TabTrigger name="home" href="/home" asChild><TabButton icon="home" label="Home" /></TabTrigger>
            <TabTrigger name="bookings" href="/bookings" asChild><TabButton icon="calendar" label="Bookings" /></TabTrigger>
            <TabTrigger name="staff" href="/staff" asChild><TabButton icon="wrench" label="Staff" /></TabTrigger>
          </XStack>
        </XStack>
      </TabList>
    </Tabs>
  )
}
