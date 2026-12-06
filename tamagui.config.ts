import { defaultConfig } from '@tamagui/config/v6'
import { createFont, createTamagui } from '@tamagui/core'

/**
 * Tradewren design system: bold and warm. Charcoal, safety orange and cream,
 * Space Grotesk throughout, big tap targets. Orange is a fill colour (charcoal text on it);
 * orange-as-text uses the darker "rust" so it passes WCAG AA on cream.
 */
export const colors = {
  charcoal: '#1F1F1F',
  charcoal2: '#3A3733',
  orange: '#FF6B2C',
  orangeSoft: '#FFE3D4',
  rust: '#B23F0B',
  cream: '#FFF8EE',
  cream2: '#F6EBDB',
  paper: '#FFFFFF',
  line: '#E7DAC6',
  muted: '#6B6259',
  green: '#1E7A46',
  greenSoft: '#DDF1E4',
  blue: '#1F5FAD',
  blueSoft: '#E1ECFA',
} as const

const space = createFont({
  family: 'SpaceGrotesk',
  size: { 1: 12, 2: 13, 3: 14, 4: 15, 5: 16, 6: 18, true: 16, 7: 20, 8: 24, 9: 30, 10: 38, 11: 46, 12: 56 },
  // px strings: on web a bare number would be a unitless line-height multiplier.
  lineHeight: { 1: '16px', 2: '18px', 3: '20px', 4: '22px', 5: '24px', 6: '26px', true: '24px', 7: '28px', 8: '30px', 9: '36px', 10: '42px', 11: '50px', 12: '58px' },
  weight: { 4: '400', 5: '500', 6: '600', 7: '700', true: '400' },
  letterSpacing: { 4: 0, 8: -0.5, 10: -1, 12: -1.5, true: 0 },
  face: {
    400: { normal: 'SpaceGrotesk' },
    500: { normal: 'SpaceGrotesk' },
    600: { normal: 'SpaceGrotesk' },
    700: { normal: 'SpaceGrotesk' },
  },
})

export const tamaguiConfig = createTamagui({
  ...defaultConfig,
  fonts: { ...defaultConfig.fonts, body: space, heading: space },
  // Longhand style props (marginTop, alignItems…) and raw brand hex values are allowed.
  settings: { ...defaultConfig.settings, onlyAllowShorthands: false, allowedStyleValues: false } as const,
})

export default tamaguiConfig
export type Conf = typeof tamaguiConfig
declare module '@tamagui/core' {
  interface TamaguiCustomConfig extends Conf {}
}
