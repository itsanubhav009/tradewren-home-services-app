/** Sample route in Austin (East 7th Street to Cherrywood), [lng, lat]. */
export const ROUTE: [number, number][] = [
  [-97.7262, 30.2628], [-97.7214, 30.2634], [-97.7176, 30.2641], [-97.7162, 30.2672], [-97.7149, 30.2706],
  [-97.7137, 30.2741], [-97.7121, 30.2768], [-97.7102, 30.2791], [-97.7096, 30.2822], [-97.7109, 30.2849],
  [-97.7121, 30.2871], [-97.7116, 30.2893],
]

/** Point at fraction t (0..1) along the route, by segment length. */
export function pointAt(t: number): [number, number] {
  const seg = ROUTE.slice(1).map((p, i) => Math.hypot(p[0] - ROUTE[i][0], p[1] - ROUTE[i][1]))
  const total = seg.reduce((a, b) => a + b, 0)
  let d = Math.max(0, Math.min(1, t)) * total
  for (let i = 0; i < seg.length; i++) {
    if (d <= seg[i]) {
      const k = seg[i] ? d / seg[i] : 0
      return [ROUTE[i][0] + (ROUTE[i + 1][0] - ROUTE[i][0]) * k, ROUTE[i][1] + (ROUTE[i + 1][1] - ROUTE[i][1]) * k]
    }
    d -= seg[i]
  }
  return ROUTE[ROUTE.length - 1]
}

export const CENTER: [number, number] = [-97.7175, 30.2762]

/** [[west, south], [east, north]] around the route, for fitting the map. */
export const BOUNDS: [[number, number], [number, number]] = [
  [Math.min(...ROUTE.map((p) => p[0])), Math.min(...ROUTE.map((p) => p[1]))],
  [Math.max(...ROUTE.map((p) => p[0])), Math.max(...ROUTE.map((p) => p[1]))],
]
