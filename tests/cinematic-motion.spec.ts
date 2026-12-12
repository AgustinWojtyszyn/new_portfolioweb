import { test, expect } from '@playwright/test';

test('only loads a single print until requested and supports touch and keyboard', async ({ page }) => {
  const prints = new Set<string>();
  page.on('request', (r) => {
    if (r.url().includes('/prints/')) prints.add(new URL(r.url()).pathname);
  });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/es');
  await expect(page.locator('.current img')).toHaveJSProperty('complete', true);
  expect([...prints]).toEqual(['/prints/andes-sm.webp']);
  await page
    .locator('.scene')
    .dispatchEvent('touchstart', { touches: [{ identifier: 1, clientX: 300, clientY: 600 }] });
  await page
    .locator('.scene')
    .dispatchEvent('touchend', { changedTouches: [{ identifier: 1, clientX: 40, clientY: 600 }] });
  await expect(page.locator('.plates')).toContainText('Ischigualasto');
  await page.getByRole('button', { name: 'Paisaje siguiente' }).press('Enter');
  await expect(page.locator('.plates')).toContainText('Cuesta del Viento');
  await page.getByRole('button', { name: 'Paisaje siguiente' }).click();
  await expect(page.locator('.plates')).toContainText('Andes');
  await page.getByRole('button', { name: 'Paisaje anterior' }).click();
  await expect(page.locator('.plates')).toContainText('Cuesta del Viento');
});

test('mobile menu closes on Escape and follows section links', async ({ page }) => {
  for (const width of [320, 375, 390, 768]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto('/es');
    const menu = page.locator('.menu summary');
    await menu.click();
    await expect(page.locator('.menu nav')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(menu).toBeFocused();
    await expect(page.locator('.menu nav')).toBeHidden();
    await menu.click();
    await page.locator('.menu a[href="/es#services"]').click();
    await expect(page.locator('.menu nav')).toBeHidden();
    await expect(page).toHaveURL(/#services$/);
    await expect(page.locator('#services')).toBeInViewport();
  }
});
