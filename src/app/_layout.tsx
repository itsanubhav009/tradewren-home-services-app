import '../../tamagui.generated.css'

import { BottomSheetModalProvider } from '@gorhom/bottom-sheet'
import { useFonts } from 'expo-font'
import { Stack } from 'expo-router'
import * as SplashScreen from 'expo-splash-screen'
import { useEffect } from 'react'
import { Platform } from 'react-native'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { TamaguiProvider } from '@tamagui/core'
import { tamaguiConfig, colors } from '../../tamagui.config'
import { hydrate } from '@/lib/store'

if (Platform.OS !== 'web') void SplashScreen.preventAutoHideAsync()

export default function RootLayout() {
  // One family, four weights (SDK 58 multi-face loading). Statically optimised into the HTML on web.
  const [loaded] = useFonts([
    {
      fontFamily: 'SpaceGrotesk',
      fontDefinitions: [
        { path: require('@expo-google-fonts/space-grotesk/400Regular/SpaceGrotesk_400Regular.ttf'), weight: 400, style: 'normal' },
        { path: require('@expo-google-fonts/space-grotesk/500Medium/SpaceGrotesk_500Medium.ttf'), weight: 500, style: 'normal' },
        { path: require('@expo-google-fonts/space-grotesk/600SemiBold/SpaceGrotesk_600SemiBold.ttf'), weight: 600, style: 'normal' },
        { path: require('@expo-google-fonts/space-grotesk/700Bold/SpaceGrotesk_700Bold.ttf'), weight: 700, style: 'normal' },
      ],
    },
  ])

  useEffect(() => {
    void hydrate()
  }, [])
  useEffect(() => {
    if (loaded && Platform.OS !== 'web') void SplashScreen.hideAsync()
  }, [loaded])

  if (!loaded && Platform.OS !== 'web') return null

  return (
    <GestureHandlerRootView style={{ flex: 1, backgroundColor: colors.cream }}>
      <SafeAreaProvider>
        <TamaguiProvider config={tamaguiConfig} defaultTheme="light">
          <BottomSheetModalProvider>
            <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.cream } }} />
          </BottomSheetModalProvider>
        </TamaguiProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  )
}
