import { lazy, Suspense } from 'react'
import { View } from 'react-native'
import { T, colors } from './ui'

// MapLibre is ~800 KB, so it loads only on the tracking screen.
const MapImpl = lazy(() => import('./route-map-impl.web'))

export function RouteMap({ progress, height = 300 }: { progress: number; height?: number }) {
  return (
    <View style={{ height, borderRadius: 20, overflow: 'hidden', backgroundColor: colors.cream2 }} accessibilityLabel="Map showing your pro's route" role="img">
      <Suspense fallback={<View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}><T color={colors.muted}>Loading map…</T></View>}>
        <MapImpl progress={progress} />
      </Suspense>
    </View>
  )
}
