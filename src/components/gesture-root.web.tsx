import { View } from 'react-native'
import { colors } from './ui'

/** Web: no global gesture root, so gesture-handler and the bottom sheet load only where they're used. */
export function GestureRoot({ children }: { children: React.ReactNode }) {
  return <View style={{ flex: 1, backgroundColor: colors.cream }}>{children}</View>
}
