import { BottomSheetModal, BottomSheetModalProvider } from '@gorhom/bottom-sheet'
import { useEffect, useRef } from 'react'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import { TimeSheet, type Slot } from './time-sheet'

/** Loaded on demand from the provider screen: the bottom sheet, its gestures and Reanimated. */
export default function TimeSheetHost({ providerName, onConfirm, onClose }: { providerName: string; onConfirm: (s: Slot) => void; onClose: () => void }) {
  const ref = useRef<BottomSheetModal>(null)
  useEffect(() => {
    const t = setTimeout(() => ref.current?.present(), 0)
    return () => clearTimeout(t)
  }, [])
  return (
    <GestureHandlerRootView style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }} pointerEvents="box-none">
      <BottomSheetModalProvider>
        <TimeSheet ref={ref} providerName={providerName} onDismiss={onClose} onConfirm={(s) => { ref.current?.dismiss(); onConfirm(s) }} />
      </BottomSheetModalProvider>
    </GestureHandlerRootView>
  )
}
