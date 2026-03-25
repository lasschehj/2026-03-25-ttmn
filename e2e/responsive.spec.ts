import { test, expect } from '@playwright/test';

test.describe('Responsive Layout Tests', () => {
  const breakpoints = [
    { name: 'mobile-sm', width: 320, height: 568 },
    { name: 'mobile-md', width: 375, height: 667 },
    { name: 'mobile-lg', width: 425, height: 812 },
    { name: 'tablet', width: 768, height: 1024 },
    { name: 'laptop', width: 1024, height: 768 },
    { name: 'desktop', width: 1440, height: 900 },
    { name: 'desktop-xl', width: 1920, height: 1080 },
  ];

  for (const breakpoint of breakpoints) {
    test(`homepage at ${breakpoint.name} (${breakpoint.width}px)`, async ({ page }) => {
      await page.setViewportSize({ 
        width: breakpoint.width, 
        height: breakpoint.height 
      });
      
      await page.goto('/');
      await page.waitForLoadState('networkidle');
      
      await expect(page).toHaveScreenshot(`homepage-${breakpoint.name}.png`, {
        fullPage: true,
      });
    });
  }

  test.describe('Content visibility at breakpoints', () => {
    test('main content is visible on mobile', async ({ page }) => {
      await page.setViewportSize({ width: 375, height: 667 });
      await page.goto('/');
      await page.waitForLoadState('networkidle');
      
      const main = page.locator('main');
      await expect(main).toBeVisible();
      await expect(main).toHaveScreenshot('main-content-mobile.png');
    });

    test('main content is visible on tablet', async ({ page }) => {
      await page.setViewportSize({ width: 768, height: 1024 });
      await page.goto('/');
      await page.waitForLoadState('networkidle');
      
      const main = page.locator('main');
      await expect(main).toBeVisible();
      await expect(main).toHaveScreenshot('main-content-tablet.png');
    });

    test('main content is visible on desktop', async ({ page }) => {
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.goto('/');
      await page.waitForLoadState('networkidle');
      
      const main = page.locator('main');
      await expect(main).toBeVisible();
      await expect(main).toHaveScreenshot('main-content-desktop.png');
    });
  });

  test.describe('Orientation changes', () => {
    test('mobile landscape', async ({ page }) => {
      await page.setViewportSize({ width: 667, height: 375 });
      await page.goto('/');
      await page.waitForLoadState('networkidle');
      
      await expect(page).toHaveScreenshot('homepage-mobile-landscape.png', {
        fullPage: true,
      });
    });

    test('tablet landscape', async ({ page }) => {
      await page.setViewportSize({ width: 1024, height: 768 });
      await page.goto('/');
      await page.waitForLoadState('networkidle');
      
      await expect(page).toHaveScreenshot('homepage-tablet-landscape.png', {
        fullPage: true,
      });
    });
  });
});
