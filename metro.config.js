const { getDefaultConfig } = require('expo/metro-config')

/**
 * Tamagui runs without its compiler here: @tamagui/metro-plugin supports Metro up to 0.87 and
 * Expo SDK 58 ships Metro 0.88. Theme/token CSS comes from `npx @tamagui/cli generate`
 * (tamagui.generated.css) and per-page component CSS is written into the static HTML (+html.tsx).
 */
module.exports = getDefaultConfig(__dirname)
