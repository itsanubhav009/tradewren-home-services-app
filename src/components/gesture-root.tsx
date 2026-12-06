import { GestureHandlerRootView } from 'react-native-gesture-handler'
import { colors } from './ui'

/** Native: gestures need a root view. */
export function GestureRoot({ children }: { children: React.ReactNode }) {
  return <GestureHandlerRootView style={{ flex: 1, backgroundColor: colors.cream }}>{children}</GestureHandlerRootView>
}
