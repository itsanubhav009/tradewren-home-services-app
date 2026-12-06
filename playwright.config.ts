import { defineConfig, devices } from '@playwright/test'

/**
 * Local: npm run build, then npm run test:e2e (serves dist on :3700).
 * Production: BASE_URL=https://tradewren-home-services-app.vercel.app npm run test:e2e
 */
const baseURL = process.env.BASE_URL ?? 'http://localhost:3700'

export default defineConfig({
  testDir: './tests',
  timeout: 90_000,
  expect: { timeout: 15_000 },
  fullyParallel: true,
  workers: process.env.BASE_URL ? 3 : undefined,
  reporter: [['list']],
  use: { baseURL, trace: 'retain-on-failure' },
  projects: [
    { name: 'mobile', use: { ...devices['Pixel 7'], viewport: { width: 390, height: 844 } } },
  ],
  webServer: process.env.BASE_URL ? undefined : { command: 'npx serve dist -l 3700', url: baseURL, reuseExistingServer: true, timeout: 60_000 },
})
