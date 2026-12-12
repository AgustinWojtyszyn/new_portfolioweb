import { test, expect } from '@playwright/test';

for (const lang of ['es', 'en']) {
  test('no clipped text or header collisions, ' + lang, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/' + lang);
    await page.evaluate(() => document.fonts.ready);
    for (const width of [
      320, 345, 360, 375, 390, 393, 412, 414, 430, 600, 700, 768, 849, 850, 900, 1020, 1021, 1024, 1280,
      1440, 1920, 2560,
    ]) {
      await page.setViewportSize({ width, height: width < 850 ? 844 : 900 });
      const layout = await page.evaluate(() => {
        const box = (s: string) => document.querySelector(s)!.getBoundingClientRect();
        return {
          overflow: document.documentElement.scrollWidth > innerWidth,
          collision:
            box('.logo').right >= box('.tools').left || box('.mast>nav').right >= box('.tools').left,
          text: [
            ...document.querySelectorAll(
              'h1 span,.lead,.mail a,.caption h3,.contact h2 a,.talk,.rail button',
            ),
          ].every(
            (el) => el.getBoundingClientRect().right <= innerWidth && el.getBoundingClientRect().left >= 0,
          ),
          top: box('.disc').top - box('.vista').top,
          button: box('.actions').bottom,
          menu: box('.menu').width,
        };
      });
      expect(layout.overflow, 'overflow ' + width).toBe(false);
      expect(layout.collision, 'header ' + width).toBe(false);
      expect(layout.text, 'text ' + width).toBe(true);
      expect(layout.top, 'disc ' + width).toBeGreaterThanOrEqual(0);
      expect(layout.button, 'action ' + width).toBeLessThan(844);
      expect(layout.menu > 0).toBe(width < 850);
    }
  });
}
