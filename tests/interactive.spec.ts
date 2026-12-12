import { test, expect } from '@playwright/test';

test('the order and approval previews update locally', async ({ page }) => {
  await page.goto('/es/work/servifood-orders');
  await page.getByRole('button', { name: 'Sumar menú' }).click();
  await expect(page.locator('output')).toContainText('20 + 5 = 25');
  await page.getByRole('button', { name: 'Quitar menú' }).click();
  await expect(page.locator('output')).toContainText('20 + 4 = 24');
  await page.locator('a.next').click();
  await expect(page.locator('h1')).toContainText('EP GESTIÓN');
  for (const expected of ['V1 / En proceso', 'V1 / Aprobado', 'V2 / Borrador']) {
    await page.locator('.workflow button').click();
    await expect(page.locator('output')).toContainText(expected);
  }
});
test('screenshots, full resolution, return focus, and maintenance work orders', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 730 });
  await page.goto('/en');
  const phone = page.locator('.food .stage');
  await phone.click();
  const viewer = page.getByRole('dialog');
  await expect(viewer.locator('img')).toHaveAttribute('src', /food-m.webp/);
  await page.keyboard.press('ArrowLeft');
  await expect(viewer.locator('img')).toHaveAttribute('src', /food.webp/);
  await viewer.locator('.pan button').click();
  await expect(viewer.locator('.pan button')).toHaveAttribute('aria-pressed', 'true');
  await page.keyboard.press('Escape');
  await expect(phone).toBeFocused();
  await page.locator('.slip button').first().click();
  await expect(page.locator('.slip')).toContainText('2/3 done');
  for (const [kind, name] of [
    ['quality', 'analysis.webp'],
    ['road', 'street.webp'],
  ]) {
    await page
      .locator('.' + kind + ' > .pager button')
      .last()
      .click();
    await expect(page.locator('.' + kind + ' .screen')).toHaveAttribute('src', new RegExp(name + '$'));
  }
});
test('jump, pause, resume, cross the finish line and restart', async ({ page }) => {
  test.setTimeout(50000);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/es#games');
  await expect(page.locator('canvas')).toHaveCount(0);
  await page.locator('.game-poster').click();
  await page.getByRole('button', { name: 'Empezar' }).click();
  await expect(page.locator('canvas')).toBeFocused();
  await page.keyboard.press('Space');
  await expect(page.locator('.hud')).not.toContainText(/^0 m/);
  await page.keyboard.press('p');
  const pos = await page.locator('.hud').innerText();
  await page.waitForTimeout(160);
  expect(await page.locator('.hud').innerText()).toBe(pos);
  await page.getByRole('button', { name: 'Continuar' }).click();
  for (let i = 0; i < 8; i++) {
    await page.locator('canvas').dispatchEvent('pointerdown', { pointerType: 'touch' });
    await page.waitForTimeout(180);
  }
  await expect(page.locator('.brief')).toContainText(/300 m · [1-9]/, { timeout: 34000 });
  await page.getByRole('button', { name: 'Otra partida' }).click();
  await expect(page.locator('.hud')).toContainText('0 / 12');
  await page.keyboard.press('Escape');
  await expect(page.locator('canvas')).toHaveCount(0);
  await expect(page.locator('.game-poster')).toBeFocused();
});
