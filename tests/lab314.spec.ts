import { test, expect } from '@playwright/test';

// Test: Verify Kontsevoy manual link and target page content
// Steps:
// 1. Navigate to https://lab314.brsu.by/
// 2. Expand browser window to full screen
// 3. Click 'Пособие Концевого М.П.'
// 4. Confirm text 'ОСНОВЫ КОМПЬЮТЕРНОЙ ЛИНГВИСТИКИ' has the link

test.describe('Lab314 site - Kontsevoy manual navigation', () => {
  test('opens manual and verifies "ОСНОВЫ КОМПЬЮТЕРНОЙ ЛИНГВИСТИКИ" link', async ({ page, context }) => {
    // 1. Navigate to homepage
    await page.goto('https://lab314.brsu.by/');

    // 2. Expand to full screen (set a large viewport)
    await page.setViewportSize({ width: 1920, height: 1080 });

    // 3. Click 'Пособие Концевого М.П.'
    const kontsevoyLink = page.getByRole('link', { name: 'Пособие Концевого М.П.' });
    await expect(kontsevoyLink).toBeVisible();

    const [newPage] = await Promise.all([
      context.waitForEvent('page'),
      kontsevoyLink.click()
    ]);

    await newPage.waitForLoadState('domcontentloaded');

    // 4. Confirm text 'ОСНОВЫ КОМПЬЮТЕРНОЙ ЛИНГВИСТИКИ' has the link on the opened page
    const linguisticsLink = newPage.getByRole('link', { name: 'ОСНОВЫ КОМПЬЮТЕРНОЙ ЛИНГВИСТИКИ' });
    await expect(linguisticsLink).toBeVisible();
    await expect(linguisticsLink).toHaveAttribute('href', /cl\.html$/);
  });
});
