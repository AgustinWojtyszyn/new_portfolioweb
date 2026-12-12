import { test, expect } from '@playwright/test';

test('bilingual full stack offer, contacts and privacy', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('/');
  await expect(page).toHaveURL(/\/es$/);
  for (const lang of ['es', 'en']) {
    if (lang === 'en') await page.getByRole('link', { name: 'EN', exact: true }).click();
    await expect(page.locator('html')).toHaveAttribute('lang', lang);
    await expect(page.locator('h1')).toContainText('Wojtyszyn');
    await expect(page.locator('.eyebrow').first()).toContainText('Full Stack');
    await expect(page.locator('.lead')).toContainText(
      lang === 'es' ? 'software empresarial' : 'enterprise software',
    );
    await expect(page.locator('#contact h2 a')).toHaveAttribute(
      'href',
      /^mailto:agustinwojtyszyn99@gmail.com/,
    );
    await expect(page.locator('.intro a[aria-label="GitHub"]')).toHaveAttribute(
      'href',
      'https://github.com/AgustinWojtyszyn',
    );
    await expect(page.locator('.intro a[aria-label="LinkedIn"]')).toHaveAttribute(
      'href',
      /linkedin.com\/in\/agustin-wojtyszyn/,
    );
    await expect(page.locator('a[href$="/privacidad"]').first()).toBeVisible();
    await expect(page.locator('.collection a[href*="/work/"]')).toHaveCount(4);
    await expect(page.locator('#games .game-poster')).toHaveCount(1);
    expect(await page.locator('main').innerText()).not.toMatch(/San Juan|EPSE|gestiQa|portfolio-evidence/i);
    for (const slug of ['paginas-web', 'aplicaciones-a-medida', 'automatizacion']) {
      await expect(page.locator('.offers a[href$="/' + slug + '"]')).toHaveCount(1);
    }
  }
  expect(errors).toEqual([]);
});

test('internal pages fit mobile and desktop and keep the project detail private from search', async ({
  page,
}) => {
  for (const lang of ['es', 'en']) {
    await page.goto('/' + lang);
    const links = await page
      .locator('.collection a:not([href="/vida"]),.offers a,.colophon a[href$="privacidad"]')
      .evaluateAll((nodes) => nodes.map((n) => n.getAttribute('href')!));
    for (const url of links) {
      expect((await page.goto(url))?.status()).toBe(200);
      await expect(page.locator('h1')).toHaveCount(1);
      if (url.includes('/work/')) {
        await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
        await page.locator('.story summary').click();
        await expect(page.locator('.story li').first()).toBeVisible();
      }
      for (const width of [320, 390, 768, 1280]) {
        await page.setViewportSize({ width, height: 800 });
        expect(await page.evaluate(() => document.documentElement.scrollWidth), url).toBeLessThanOrEqual(
          width,
        );
      }
    }
  }
  const game = await page.request.get('/vida');
  expect(game.status()).toBe(200);
  expect(game.url()).toContain('vida-game/index.html');
});

test('copy email, return to top, and keep current service when switching language', async ({
  page,
  context,
}) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/es');
  await page.locator('.talk').click();
  await expect(page.locator('#contact')).toBeInViewport();
  await page.getByRole('button', { name: 'Copiar correo' }).click();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('agustinwojtyszyn99@gmail.com');
  await page.getByRole('link', { name: 'Volver arriba' }).click();
  await expect(page.locator('#top')).toBeInViewport();
  await page.goto('/es/servicios/automatizacion');
  await page.getByRole('link', { name: 'EN', exact: true }).click();
  await expect(page).toHaveURL(/\/en\/servicios\/automatizacion$/);
  await page.locator('details:not(.menu) summary').first().click();
  await expect(page.locator('details:not(.menu) p').first()).toBeVisible();
  const share = await page.request.get('/opengraph-image');
  expect(share.headers()['content-type']).toContain('image/jpeg');
});
