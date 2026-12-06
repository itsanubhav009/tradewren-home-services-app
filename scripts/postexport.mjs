// After `expo export -p web`: install the static landing page at "/", copy its fonts,
// expose the not-found page as Vercel's 404.html and write a sitemap.
import { copyFileSync, mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs'

const SITE = 'https://tradewren-home-services-app.vercel.app'
mkdirSync('dist/fonts', { recursive: true })
for (const [w, dir] of [[400, '400Regular'], [500, '500Medium'], [700, '700Bold']]) {
  copyFileSync(`node_modules/@expo-google-fonts/space-grotesk/${dir}/SpaceGrotesk_${dir}.ttf`, `dist/fonts/SpaceGrotesk-${w}.ttf`)
}
copyFileSync('web/landing.html', 'dist/index.html')
mkdirSync('dist/maplibre', { recursive: true })
copyFileSync('node_modules/maplibre-gl/dist/maplibre-gl-worker.mjs', 'dist/maplibre/maplibre-gl-worker.mjs')
if (existsSync('dist/+not-found.html')) copyFileSync('dist/+not-found.html', 'dist/404.html')
const pages = ['/', '/onboarding', '/home', '/staff', ...JSON.parse(readFileSync('dist/.routes.json', 'utf8'))]
writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[...new Set(pages)].map((p) => `  <url><loc>${SITE}${p}</loc></url>`).join('\n')}\n</urlset>\n`)
console.log('postexport: landing, fonts, 404 and sitemap written')
