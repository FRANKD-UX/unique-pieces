import { expect, test } from '@playwright/test'

const whatsapp = 'https://wa.me/27681842755'
const digits = (value: string) => Number(value.replace(/[^0-9]/g, ''))

for (const width of [360, 390, 768, 1024, 1440]) {
  test(`production layout and images at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 920 })
    const errors: string[] = []
    page.on('pageerror', error => errors.push(error.message))
    page.on('console', message => {
      if (message.type() === 'error') errors.push(message.text())
    })
    page.on('response', response => {
      if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`)
    })
    await page.goto('./')
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    await page.locator('footer').scrollIntoViewIfNeeded()
    const photos = page.locator('img:visible')
    for (const photo of await photos.all()) {
      await photo.scrollIntoViewIfNeeded()
      await expect.poll(() => photo.evaluate(image => (image as HTMLImageElement).naturalWidth)).toBeGreaterThan(0)
    }
    const outside = await page.locator('main section, .closing-content, .builder, .hero-actions, footer').evaluateAll(elements => elements
      .filter(element => {
        const rect = element.getBoundingClientRect()
        const intentionalDecoration = element.classList.contains('hero') || element.classList.contains('closing')
        return rect.left < -1 || rect.right > innerWidth + 1 ||
          (!intentionalDecoration && element.scrollWidth > element.clientWidth + 2)
      }).map(element => element.id || element.className))
    expect(outside).toEqual([])
    const heading = await page.locator('#collection-title').boundingBox()
    const rail = await page.locator('#gallery-rail').boundingBox()
    if (heading && rail && heading.y + heading.height > rail.y) {
      const headingRight = await page.locator('#collection-title').evaluate(element => {
        const text = document.createRange()
        text.selectNodeContents(element)
        return text.getBoundingClientRect().right
      })
      expect(headingRight).toBeLessThan(rail.x)
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
    expect(errors).toEqual([])
  })
}

test('mobile navigation, anchor links and keyboard focus', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('./')
  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused()
  const toggle = page.getByRole('button', { name: 'Open menu' })
  await toggle.focus()
  await page.keyboard.press('Enter')
  await expect(page.getByRole('button', { name: 'Close menu' })).toHaveAttribute('aria-expanded', 'true')
  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: 'Home', exact: true })).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(toggle).toBeFocused()
  await toggle.click()
  await page.getByRole('navigation').getByRole('link', { name: 'Pricing' }).click()
  await expect(page).toHaveURL(/#pricing$/)
  await expect(page.locator('#pricing')).toBeFocused()
  await expect(toggle).toHaveAttribute('aria-expanded', 'false')
  await page.getByRole('link', { name: 'Create Your Rug' }).click()
  await expect(page).toHaveURL(/#studio$/)
  await page.getByRole('link', { name: 'Design Your Rug' }).click()
  await expect(page).toHaveURL(/#rug-builder$/)
  await page.getByRole('link', { name: 'View the Collection' }).click()
  await expect(page).toHaveURL(/#collection$/)
  await expect(page.getByRole('link', { name: 'WhatsApp Us' })).toHaveAttribute('href', whatsapp)
})

test('gallery keyboard navigation, reel labels and focus restoration', async ({ page }) => {
  await page.goto('./')
  const explore = page.getByRole('button', { name: 'Explore the Gallery' })
  const first = page.getByRole('button', { name: 'View Refentse' })
  await explore.click()
  await expect(first).toBeFocused()
  await page.keyboard.press('Enter')
  const dialog = page.getByRole('dialog')
  await expect(dialog).toBeVisible()
  await expect(dialog.getByRole('button', { name: 'Close gallery' })).toBeFocused()
  await expect(dialog.getByText('Reel cover · 1 / 6')).toBeVisible()
  await page.keyboard.press('ArrowLeft')
  await expect(dialog.getByText('Corporate logo rug')).toBeVisible()
  await dialog.getByRole('button', { name: 'Next piece' }).click()
  await expect(dialog.getByText('Refentse')).toBeVisible()
  await page.keyboard.press('ArrowRight')
  await expect(dialog.getByText('Tufted portrait')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()
  await expect(first).toBeFocused()
  await page.getByRole('button', { name: 'Scroll gallery right' }).click()
  await expect.poll(() => page.locator('#gallery-rail').evaluate(list => list.scrollLeft)).toBeGreaterThan(0)
})

test('studio price tiers, deposit arithmetic and quote-only designs', async ({ page }) => {
  await page.goto('./')
  const studio = page.getByRole('form', { name: 'Design your rug' })
  const size = studio.getByLabel('Rug size / category')
  const count = studio.getByLabel('Number of colours')
  await expect(studio.getByText('Indicative total')).toHaveCount(0)
  await size.selectOption('small')
  await expect(studio.getByText('Indicative total')).toHaveCount(0)
  const tiers = [
    { size: 'small', count: '3', total: 1150 },
    { size: 'small', count: '4+', total: 1800 },
    { size: 'medium', count: '4+', total: 2800 },
    { size: 'large', count: '3', total: 3800 },
    { size: 'portrait', count: '4+', total: 4800 },
  ]
  for (const tier of tiers) {
    if (tier.size === 'portrait') await studio.getByLabel('Design type').selectOption('Self portrait')
    await size.selectOption(tier.size)
    await count.selectOption(tier.count)
    const amounts = (await studio.locator('.estimate dd').allTextContents()).map(digits)
    expect(amounts).toEqual([tier.total, tier.total / 2, tier.total / 2])
    expect(amounts[1] + amounts[2]).toBe(amounts[0])
  }
  await expect(studio.getByText('Attach a clear reference photo', { exact: false })).toBeVisible()
  await studio.getByLabel('Design type').selectOption('Other / bespoke')
  await expect(studio.getByText('Request a quote')).toBeVisible()
  await expect(studio.getByText('Indicative total')).toHaveCount(0)
  await studio.getByLabel('Design type').selectOption('Name / text')
  await size.selectOption('small')
  await count.selectOption('1–2')
  await expect(studio.getByText('Request a quote')).toBeVisible()
})

test('studio validates and opens an encoded WhatsApp draft', async ({ page, context }) => {
  await context.route('https://wa.me/**', route => route.fulfill({ body: 'WhatsApp test destination' }))
  await page.goto('./')
  const studio = page.getByRole('form', { name: 'Design your rug' })
  const submit = studio.getByRole('button', { name: 'Enquire on WhatsApp' })
  const idea = studio.getByLabel('Name or text')
  await studio.getByLabel('Rug size / category').selectOption('small')
  await studio.getByLabel('Number of colours').selectOption('3')
  await idea.fill('   ')
  await submit.click()
  await expect(idea).toBeFocused()
  expect(await idea.evaluate(input => (input as HTMLInputElement).validationMessage)).toBe('Enter the name or text for your rug.')
  const name = 'Zoë & Léo 🧶'
  await idea.fill(name)
  await expect(studio.getByText('Design preview — illustration only')).toBeVisible()
  await expect(studio.locator('.preview-rug')).toHaveText(name)
  await studio.getByRole('checkbox', { name: 'Hot pink' }).check()
  await studio.getByLabel('Other colours').fill('Café au lait')
  await studio.getByLabel('Additional details').fill('For my home & studio.')
  const [popup] = await Promise.all([page.waitForEvent('popup'), submit.click()])
  await popup.waitForLoadState()
  const url = new URL(popup.url())
  expect(url.origin + url.pathname).toBe(whatsapp)
  expect(url.search).toContain('%26')
  expect(url.search).toContain('%C3%AB')
  expect(url.search).toContain('%F0%9F%A7%B6')
  const message = url.searchParams.get('text')
  expect(message).toContain(name)
  expect(message).toContain('Small · 50 × 60 cm')
  expect(message).toContain('Hot pink, Café au lait')
  expect(message).toContain('For my home & studio.')
  expect(message?.match(/50% deposit: (.*)/)?.[1].replace(/\D/g, '')).toBe('575')
  await popup.close()

  await studio.getByLabel('Design type').selectOption('Other / bespoke')
  await studio.getByLabel('Describe your idea').fill('A shaped wall hanging.')
  const [quote] = await Promise.all([page.waitForEvent('popup'), submit.click()])
  await quote.waitForLoadState()
  const quoteMessage = new URL(quote.url()).searchParams.get('text')
  expect(quoteMessage).toContain('Indicative total: Request a quote')
  expect(quoteMessage).toContain('50% deposit: To be confirmed')
  expect(quoteMessage).toContain('I can attach a reference image')
})

test('slow asset responses preserve the hero layout and load images', async ({ page }) => {
  await page.route('**/media/*.webp', async route => {
    await new Promise<void>(resolve => setTimeout(resolve, 350))
    await route.continue()
  })
  const failures: string[] = []
  page.on('requestfailed', request => failures.push(request.url()))
  await page.goto('./', { waitUntil: 'domcontentloaded' })
  const hero = page.getByRole('img', { name: /CHLOE heart rug in hot pink/ })
  const before = await hero.boundingBox()
  await expect.poll(() => hero.evaluate(image => (image as HTMLImageElement).naturalWidth)).toBeGreaterThan(0)
  const after = await hero.boundingBox()
  expect(before?.height).toBe(after?.height)
  expect(failures).toEqual([])
})
