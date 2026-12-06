import { expect, test } from '@playwright/test'

test('landing is static HTML with no app JavaScript, indexable, with the footer', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Customers book.')
  expect(await page.locator('script[src*="/_expo/"]').count()).toBe(0)
  await expect(page.locator('meta[name="robots"]')).toHaveCount(0)
  await expect(page.locator('footer')).toContainText('Tradewren is a Boolean Works product · booleanworks.com')
  await page.getByTestId('cta-customer').click()
  await expect(page).toHaveURL(/\/onboarding/)
  await expect(page.getByTestId('onboarding-next')).toBeVisible()
})

test('onboarding pages through to home; search finds services', async ({ page }) => {
  await page.goto('/onboarding')
  await page.getByTestId('onboarding-next').click()
  await page.getByTestId('onboarding-next').click()
  await expect(page.getByTestId('onboarding-next')).toHaveText('Get started')
  await page.getByTestId('onboarding-next').click()
  await expect(page).toHaveURL(/\/home/)
  await page.getByTestId('search').fill('drain')
  await expect(page.getByTestId('search-results')).toContainText('Unblock a drain')
})

test('full booking: provider, time window, checkout, tracking, job done, rating', async ({ page }) => {
  await page.goto('/home')
  await page.getByTestId('cat-plumbing').click()
  await page.getByTestId('provider-eastside-plumbing').click()
  await page.getByTestId('service-drain').click()
  await page.getByTestId('choose-time').click()
  await expect(page.getByTestId('time-sheet')).toBeVisible()
  await page.getByTestId('day-1').click()
  await page.getByTestId('window-2').click()
  await page.getByTestId('continue-checkout').click()
  await expect(page).toHaveURL(/\/checkout/)
  await expect(page.getByTestId('checkout-total')).toHaveText('$149')
  await expect(page.getByTestId('checkout-when')).toContainText('Tomorrow · 12–2 pm')
  await page.getByTestId('pay').click()
  await expect(page).toHaveURL(/\/tracking/)
  await expect(page.getByTestId('paid-banner')).toContainText('Paid $149')
  await expect(page.getByTestId('tracking-headline')).toContainText('Arriving in', { timeout: 10_000 })
  await expect(page.getByTestId('tracking-headline')).toHaveText('Your pro has arrived', { timeout: 40_000 })
  await page.getByTestId('sim-start').click()
  await expect(page.getByTestId('tracking-headline')).toHaveText('Work in progress')
  await page.getByTestId('sim-finish').click()
  await page.getByTestId('rate-job').click()
  await expect(page).toHaveURL(/\/complete/)
  await page.getByTestId('star-5').click()
  await page.getByTestId('send-rating').click()
  await expect(page.getByTestId('rating-saved')).toContainText('5 out of 5')
  await page.goto('/bookings')
  await expect(page.getByTestId('booking-list')).toContainText('Complete · rated 5/5')
})

test('staff mode moves a job along and drives the customer tracking screen', async ({ page }) => {
  await page.goto('/staff')
  await page.getByTestId('job-job-1044').click()
  await expect(page.getByTestId('staff-advance')).toHaveText('Start driving')
  await page.getByTestId('staff-advance').click()
  await expect(page.getByTestId('staff-advance')).toHaveText('Mark arrived')
  await page.goto('/staff')
  await expect(page.getByTestId('job-job-1044')).toContainText('On the way')
})

test('category filters: insured only hides uninsured pros', async ({ page }) => {
  await page.goto('/category/electrical')
  await expect(page.getByTestId('provider-current-co')).toBeVisible()
  await page.getByTestId('insured-only').click()
  await expect(page.getByTestId('provider-current-co')).toHaveCount(0)
  await expect(page.getByTestId('provider-bright-spark')).toBeVisible()
})

for (const width of [360, 390]) {
  test(`no horizontal scroll at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 })
    for (const p of ['/', '/onboarding', '/home', '/category/plumbing', '/provider/eastside-plumbing', '/staff', '/bookings']) {
      await page.goto(p)
      await page.waitForLoadState('networkidle')
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
      expect(overflow, `${p} overflows by ${overflow}px`).toBeLessThanOrEqual(0)
    }
  })
}

test('unknown pages return 404', async ({ page }) => {
  const res = await page.goto('/no-such-page')
  expect(res?.status()).toBe(404)
})
