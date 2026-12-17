import { expect, test } from '@playwright/test'

const whatsapp = 'https://wa.me/27681842755'
const digits = (value: string) => Number(value.replace(/[^0-9]/g, ''))

for (const width of [360, 390, 768, 1024, 1440, 1920]) {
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
      expect(headingRight + 18).toBeLessThan(rail.x)
    }
    const clippedHeadings = await page.locator('main h1, main h2, main h3').evaluateAll(headings => headings
      .filter(element => {
        const text = document.createRange()
        text.selectNodeContents(element)
        return [...text.getClientRects()].some(rect => rect.left < 0 || rect.right > innerWidth)
      }).map(element => element.textContent))
    expect(clippedHeadings).toEqual([])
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
  await expect(page).toHaveURL(/#rug-builder$/)
  await expect(page.getByRole('form', { name: 'Design your rug' })).toBeFocused()
  await page.getByRole('link', { name: 'Design Your Rug' }).click()
  await expect(page).toHaveURL(/#rug-builder$/)
  await page.getByRole('link', { name: 'View the Collection' }).click()
  await expect(page).toHaveURL(/#collection$/)
  await expect(page.getByRole('link', { name: 'WhatsApp Us' })).toHaveAttribute('href', whatsapp)
  await expect(page.getByRole('link', { name: 'WhatsApp +27 68 184 2755' })).toHaveAttribute('href', whatsapp)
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
  await expect(dialog.getByText('Reel cover · 1 / 8')).toBeVisible()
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
  const locationPhoto = page.getByRole('button', { name: 'View Heart rug on location' })
  await locationPhoto.click()
  await expect(dialog.getByText('Photograph · 6 / 8')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(locationPhoto).toBeFocused()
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

test('pricing shortcuts apply all tiers, focus the Studio and preserve the draft', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('./')
  const studio = page.getByRole('form', { name: 'Design your rug' })
  const pricing = page.getByRole('region', { name: 'Our Custom Rug Sizes' })
  await studio.getByLabel('Design type').selectOption('Logo')
  await studio.getByLabel('Describe your idea').fill('A blue circle logo.')

  for (const tier of [
    { label: /Medium/, size: 'medium', count: '', total: 2800 },
    { label: /Small \(3 colours\)/, size: 'small', count: '3', total: 1150 },
    { label: /Small \(4\+ colours\)/, size: 'small', count: '4+', total: 1800 },
    { label: /Large/, size: 'large', count: '4+', total: 3800 },
    { label: /Self portrait/, size: 'portrait', count: '4+', total: 4800 },
    { label: /Medium/, size: 'medium', count: '4+', total: 2800 },
  ]) {
    const option = pricing.getByRole('button', { name: tier.label })
    await option.focus()
    await page.keyboard.press('Enter')
    await expect(page).toHaveURL(/#rug-builder$/)
    await expect(studio).toBeFocused()
    await expect(option).toHaveAttribute('aria-pressed', 'true')
    await expect(studio.getByLabel('Rug size / category')).toHaveValue(tier.size)
    await expect(studio.getByLabel('Number of colours')).toHaveValue(tier.count)
    await expect(studio.getByLabel('Design type')).toHaveValue(tier.size === 'portrait' ? 'Self portrait' : 'Logo')
    const values = (await studio.locator('.estimate dd').allTextContents()).map(digits)
    expect(values).toEqual([tier.total, tier.total / 2, tier.total / 2])
  }
  await expect(studio.getByLabel('Describe your idea')).toHaveValue('A blue circle logo.')
  await studio.getByLabel('Rug size / category').selectOption('bespoke')
  await expect(studio.getByText('Request a quote')).toBeVisible()
  await expect(pricing.getByRole('button', { pressed: true })).toHaveCount(0)
})

test('name preview updates shape, lettering and background independently', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 844 })
  await page.goto('./')
  const studio = page.getByRole('form', { name: 'Design your rug' })
  const preview = studio.locator('.preview-rug')
  await expect(studio.getByText('Design preview — illustration only')).toBeVisible()
  await expect(preview).toHaveAttribute('data-shape', 'oval')
  await studio.getByLabel('Name or text').fill('ThirtyLettersFitInThisPreview')
  await expect(preview).toHaveText('ThirtyLettersFitInThisPreview')
  for (const [label, shape] of [['Heart', 'heart'], ['Rectangle', 'rectangle'], ['Oval', 'oval']]) {
    await studio.getByRole('radio', { name: label, exact: true }).check()
    await expect(preview).toHaveAttribute('data-shape', shape)
    if (shape === 'heart') {
      const clip = await preview.evaluate(element => getComputedStyle(element, '::before').clipPath)
      expect(clip).toContain('preview-heart')
    }
  }
  await studio.getByLabel('Lettering colour').selectOption('Yellow')
  await studio.getByLabel('Background colour').selectOption('Blue')
  await expect(preview).toHaveCSS('color', 'rgb(245, 200, 75)')
  expect(await preview.evaluate(element => getComputedStyle(element, '::before').backgroundColor)).toBe('rgb(108, 171, 233)')
  await expect(studio.getByText(/confirm shape availability/)).toBeVisible()
  await studio.getByLabel('Design type').selectOption('Logo')
  await expect(studio.getByRole('radio', { name: 'Heart' })).toHaveCount(0)
  await expect(preview).toHaveCount(0)
  await studio.getByLabel('Design type').selectOption('Name / text')
  await expect(studio.getByLabel('Lettering colour')).toHaveValue('Yellow')
  await expect(preview).toHaveText('ThirtyLettersFitInThisPreview')
})

test('mobile gallery, pricing and Studio controls provide 44px touch targets', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 })
  await page.goto('./')
  const controls = page.locator('.menu-toggle, .gallery-controls button, .price-option, .shape-option, .swatch, .footer .social-links a')
  for (const control of await controls.all()) {
    const bounds = await control.boundingBox()
    expect(bounds?.width).toBeGreaterThanOrEqual(44)
    expect(bounds?.height).toBeGreaterThanOrEqual(44)
  }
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
  await studio.getByRole('radio', { name: 'Heart' }).check()
  await studio.getByLabel('Lettering colour').selectOption('Yellow')
  await studio.getByLabel('Background colour').selectOption('Purple')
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
  expect(message).toContain('Preferred shape: Heart (please confirm availability)')
  expect(message).toContain('Lettering colour: Yellow')
  expect(message).toContain('Background colour: Purple')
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
  expect(quoteMessage).not.toContain('Preferred shape:')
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
