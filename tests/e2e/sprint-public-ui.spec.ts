import { expect, test } from '@playwright/test'

const baseUrl = 'http://127.0.0.1:3000'

test('demo filters and search work with accessible controls', async ({ page }) => {
  await page.goto(`${baseUrl}/demo/leads`)

  await expect(page.getByRole('navigation').first()).toBeVisible()
  const rows = page.locator('tbody tr')
  await expect(rows).toHaveCount(8)

  await page.getByRole('button', { name: /Qualifi/ }).click()
  await expect(rows).toHaveCount(2)

  await page.getByRole('searchbox', { name: /Rechercher/ }).fill('Marie')
  await expect(rows).toHaveCount(1)

  await page.locator('label[for="demo-select-visible-leads"]').click()
  await expect(page.getByRole('checkbox', { name: /tous les prospects/ })).toBeChecked()
  await expect(page.getByRole('checkbox', { name: /Marie Dupont/ })).toBeChecked()

  const desktopScreenshot = await page.screenshot({ fullPage: true })
  expect(desktopScreenshot.byteLength).toBeGreaterThan(0)

  await page.getByRole('button', { name: /Tous/ }).click()
  await page.getByRole('searchbox', { name: /Rechercher/ }).fill('')
  await page.setViewportSize({ width: 390, height: 844 })

  const mobileHasHorizontalOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth
  )
  expect(mobileHasHorizontalOverflow).toBe(false)

  const mobileScreenshot = await page.screenshot({ fullPage: true })
  expect(mobileScreenshot.byteLength).toBeGreaterThan(0)
})

test('about timeline updates its active step by pointer and keyboard', async ({ page }) => {
  await page.goto(`${baseUrl}/about`)

  const timeline = page.getByRole('group', { name: /Chronologie/ })
  const futureStep = timeline.getByRole('button').filter({ hasText: /venir/ })
  await futureStep.click()
  await expect(futureStep).toHaveAttribute('aria-pressed', 'true')

  const firstStep = timeline.getByRole('button').first()
  await firstStep.focus()
  await page.keyboard.press('Space')
  await expect(firstStep).toHaveAttribute('aria-pressed', 'true')

  const timelineScreenshot = await page.screenshot({ fullPage: true })
  expect(timelineScreenshot.byteLength).toBeGreaterThan(0)
})
