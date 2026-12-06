import MapView, { Marker, Polyline, PROVIDER_DEFAULT } from 'react-native-maps'
import { View } from 'react-native'
import { BOUNDS, ROUTE, pointAt } from '@/lib/route'
import { colors } from './ui'

/** Native map (react-native-maps). The web build uses route-map.web.tsx (MapLibre). */
export function RouteMap({ progress, height = 300 }: { progress: number; height?: number }) {
  const [lng, lat] = pointAt(progress)
  return (
    <View style={{ height, borderRadius: 20, overflow: 'hidden' }}>
      <MapView provider={PROVIDER_DEFAULT} style={{ flex: 1 }} initialRegion={{ latitude: (BOUNDS[0][1] + BOUNDS[1][1]) / 2, longitude: (BOUNDS[0][0] + BOUNDS[1][0]) / 2, latitudeDelta: (BOUNDS[1][1] - BOUNDS[0][1]) * 1.5, longitudeDelta: (BOUNDS[1][0] - BOUNDS[0][0]) * 2.2 }} accessibilityLabel="Map showing your pro's route">
        <Polyline coordinates={ROUTE.map(([longitude, latitude]) => ({ latitude, longitude }))} strokeColor={colors.orange} strokeWidth={5} />
        <Marker coordinate={{ latitude: ROUTE.at(-1)![1], longitude: ROUTE.at(-1)![0] }} title="You" pinColor={colors.charcoal} />
        <Marker coordinate={{ latitude: lat, longitude: lng }} title="Your pro" pinColor={colors.orange} />
      </MapView>
    </View>
  )
}
