import 'maplibre-gl/dist/maplibre-gl.css'
import { setWorkerUrl } from 'maplibre-gl'
import MapGL, { Layer, Marker, Source } from 'react-map-gl/maplibre'
import { BOUNDS, ROUTE, pointAt } from '@/lib/route'

// Metro doesn't emit MapLibre's worker, so it's copied to /maplibre/ after export (scripts/postexport.mjs).
setWorkerUrl('/maplibre/maplibre-gl-worker.mjs')

/** Web map: MapLibre with OpenFreeMap tiles (free, no key; attribution shown by the style). */
export default function MapImpl({ progress }: { progress: number }) {
  const [lng, lat] = pointAt(progress)
  const end = ROUTE[ROUTE.length - 1]
  return (
    <MapGL
      initialViewState={{ bounds: BOUNDS, fitBoundsOptions: { padding: { top: 36, bottom: 36, left: 40, right: 40 } } }}
      mapStyle="https://tiles.openfreemap.org/styles/liberty"
      style={{ width: '100%', height: '100%' }}
      attributionControl={{ compact: true }}
      dragRotate={false}
      cooperativeGestures
    >
      <Source id="route" type="geojson" data={{ type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: ROUTE } }}>
        <Layer id="route-casing" type="line" paint={{ 'line-color': '#1F1F1F', 'line-width': 9, 'line-opacity': 0.25 }} layout={{ 'line-cap': 'round', 'line-join': 'round' }} />
        <Layer id="route-line" type="line" paint={{ 'line-color': '#FF6B2C', 'line-width': 5 }} layout={{ 'line-cap': 'round', 'line-join': 'round' }} />
      </Source>
      <Marker longitude={end[0]} latitude={end[1]} anchor="bottom">
        <div aria-label="Your address" style={{ width: 22, height: 22, borderRadius: 11, background: '#1F1F1F', border: '4px solid #FFF8EE', boxShadow: '0 2px 6px rgba(0,0,0,.3)' }} />
      </Marker>
      <Marker longitude={lng} latitude={lat} anchor="center">
        <div aria-label="Your pro" style={{ width: 34, height: 34, borderRadius: 17, background: '#FF6B2C', border: '4px solid #1F1F1F', boxShadow: '0 4px 12px rgba(0,0,0,.35)' }} />
      </Marker>
    </MapGL>
  )
}
