import Svg, { Circle, Path, Rect } from 'react-native-svg'
import type { CategoryId } from '@/lib/data'

type P = { size?: number; color?: string }
const base = (size: number) => ({ width: size, height: size, viewBox: '0 0 24 24', fill: 'none' as const })

export function CategoryIcon({ id, size = 28, color = '#1F1F1F' }: P & { id: CategoryId }) {
  const s = { stroke: color, strokeWidth: 1.8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }
  return (
    <Svg {...base(size)} aria-hidden>
      {id === 'plumbing' && <><Path d="M5 4h6v5h5a3 3 0 0 1 3 3v2" {...s} /><Path d="M19 18c0 1.1-.9 2-2 2s-2-.9-2-2c0-1.5 2-3.5 2-3.5s2 2 2 3.5Z" {...s} /></>}
      {id === 'electrical' && <Path d="M13 3 6 13h5l-1 8 7-10h-5l1-8Z" {...s} />}
      {id === 'cleaning' && <><Path d="M8 3h4v5l3 3v9H5v-9l3-3V3Z" {...s} /><Path d="M17 5l3-1M17 8h3M17 11l3 1" {...s} /></>}
      {id === 'handyman' && <><Path d="m14 6 4 4-9 9H5v-4l9-9Z" {...s} /><Path d="m16 4 4 4" {...s} /></>}
      {id === 'locksmith' && <><Circle cx="8" cy="12" r="4" {...s} /><Path d="M12 12h9M18 12v3M21 12v2" {...s} /></>}
      {id === 'appliance' && <><Rect x="5" y="3" width="14" height="18" rx="2" {...s} /><Circle cx="12" cy="13" r="4" {...s} /><Path d="M8 6h2" {...s} /></>}
      {id === 'painting' && <><Rect x="4" y="3" width="14" height="6" rx="1" {...s} /><Path d="M18 6h2v5h-8v3M12 14v7" {...s} /></>}
      {id === 'gardening' && <><Path d="M12 21v-9M12 12c0-4 3-7 7-7 0 4-3 7-7 7ZM12 15c0-3-2.5-5.5-6-5.5 0 3 2.5 5.5 6 5.5Z" {...s} /></>}
    </Svg>
  )
}

export function Icon({ name, size = 22, color = '#1F1F1F' }: P & { name: 'home' | 'calendar' | 'wrench' | 'search' | 'back' | 'check' | 'shield' | 'badge' | 'clock' | 'pin' | 'star' | 'starFill' | 'card' | 'arrow' | 'phone' | 'chat' }) {
  const s = { stroke: color, strokeWidth: 1.9, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }
  return (
    <Svg {...base(size)} aria-hidden>
      {name === 'home' && <Path d="M4 11 12 4l8 7v9h-5v-6H9v6H4v-9Z" {...s} />}
      {name === 'calendar' && <><Rect x="4" y="5" width="16" height="15" rx="2" {...s} /><Path d="M4 10h16M9 3v4M15 3v4" {...s} /></>}
      {name === 'wrench' && <Path d="M14.5 5.5a4 4 0 0 0 4.9 5L12 18l-3 1-1-1 1-3 7.5-7.5a4 4 0 0 1-2-2Z" {...s} />}
      {name === 'search' && <><Circle cx="11" cy="11" r="6" {...s} /><Path d="m20 20-4.5-4.5" {...s} /></>}
      {name === 'back' && <Path d="M15 5 8 12l7 7" {...s} />}
      {name === 'arrow' && <Path d="M5 12h14m-6-6 6 6-6 6" {...s} />}
      {name === 'check' && <Path d="m5 12 4.5 4.5L19 7" {...s} />}
      {name === 'shield' && <Path d="M12 3 5 6v6c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6l-7-3Z" {...s} />}
      {name === 'badge' && <><Circle cx="12" cy="10" r="6" {...s} /><Path d="m9.5 10 1.8 1.8L15 8.2M9 15.5 8 21l4-2 4 2-1-5.5" {...s} /></>}
      {name === 'clock' && <><Circle cx="12" cy="12" r="8" {...s} /><Path d="M12 8v4l3 2" {...s} /></>}
      {name === 'pin' && <><Path d="M12 21s-6-6-6-11a6 6 0 1 1 12 0c0 5-6 11-6 11Z" {...s} /><Circle cx="12" cy="10" r="2" {...s} /></>}
      {name === 'star' && <Path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5L12 16.6 7.1 19.2l.9-5.5-4-3.9 5.6-.8L12 4Z" {...s} />}
      {name === 'starFill' && <Path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5L12 16.6 7.1 19.2l.9-5.5-4-3.9 5.6-.8L12 4Z" fill={color} {...s} />}
      {name === 'card' && <><Rect x="3" y="6" width="18" height="13" rx="2" {...s} /><Path d="M3 10h18M7 15h4" {...s} /></>}
      {name === 'phone' && <Path d="M6 4h3l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 4 6a2 2 0 0 1 2-2Z" {...s} />}
      {name === 'chat' && <Path d="M5 5h14v10H9l-4 4V5Z" {...s} />}
    </Svg>
  )
}

export function Logo({ size = 28, color = '#1F1F1F' }: P) {
  return (
    <Svg width={size} height={size} viewBox="0 0 32 32" aria-hidden>
      <Rect width="32" height="32" rx="9" fill={color} />
      <Path d="M8 12h16M16 12v12" stroke="#FF6B2C" strokeWidth={3.2} strokeLinecap="round" />
      <Circle cx="23" cy="21" r="3" fill="#FFF8EE" />
    </Svg>
  )
}
