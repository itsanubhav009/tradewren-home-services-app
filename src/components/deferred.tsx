import { useEffect, useState } from 'react'
import { Platform, View } from 'react-native'

/**
 * Web: renders children once the browser is idle after hydration, so below-the-fold lists
 * don't add to the initial main-thread work. Native: renders straight away.
 */
export function Deferred({ children, placeholderHeight = 0 }: { children: React.ReactNode; placeholderHeight?: number }) {
  const [ready, setReady] = useState(Platform.OS !== 'web')
  useEffect(() => {
    if (ready) return
    const w = globalThis as unknown as { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number; cancelIdleCallback?: (id: number) => void }
    if (w.requestIdleCallback) {
      const id = w.requestIdleCallback(() => setReady(true), { timeout: 1500 })
      return () => w.cancelIdleCallback?.(id)
    }
    const t = setTimeout(() => setReady(true), 300)
    return () => clearTimeout(t)
  }, [ready])
  return ready ? <>{children}</> : placeholderHeight ? <View style={{ height: placeholderHeight }} aria-hidden /> : null
}
