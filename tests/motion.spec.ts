import { test, expect } from '@playwright/test';

test('work, services and contact remain usable without JavaScript', async ({ browser, baseURL }) => {
  const page = await browser.newPage({
    baseURL,
    javaScriptEnabled: false,
    viewport: { width: 390, height: 844 },
  });
  await page.goto('/es');
  await expect(page.locator('h1')).toContainText('Agustín');
  await expect(page.locator('.offers article')).toHaveCount(3);
  await expect(page.locator('.collection a')).toHaveCount(4);
  await expect(page.locator('#contact a[href^="mailto:"]').first()).toBeVisible();
  await page.locator('.menu summary').click();
  await expect(page.locator('.menu nav')).toBeVisible();
  await page.close();
});

test('reduced motion removes transitions and animation without hiding content', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/es');
  await expect(page.locator('h1')).toBeVisible();
  await expect(page.locator('#work h2')).toBeVisible();
  expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
  expect(await page.locator('html').evaluate((el) => getComputedStyle(el).scrollBehavior)).toBe('auto');
  await expect(page.locator('canvas,video')).toHaveCount(0);
});

test('paper, ink, and accent are distinct across the page', async ({ page }) => {
  await page.goto('/es');
  const colors = await page.evaluate(() =>
    ['html', '#work', '#about', '#contact', '.disc'].map(
      (sel) => getComputedStyle(document.querySelector(sel)!).backgroundColor,
    ),
  );
  expect(colors[1]).toEqual(colors[3]);
  expect(new Set(colors).size).toBe(4);
});
