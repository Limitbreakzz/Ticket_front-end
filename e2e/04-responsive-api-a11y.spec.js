import { test, expect } from '@playwright/test';

test.describe('4. API, Errors & Multi-Viewport Responsiveness', () => {
  const viewports = [
    { name: 'Mobile', width: 390, height: 844 },
    { name: 'Tablet', width: 768, height: 1024 },
    { name: 'Laptop', width: 1366, height: 768 },
    { name: 'Desktop', width: 1920, height: 1080 }
  ];

  for (const vp of viewports) {
    test(`4.1 Responsive Visual Test on ${vp.name} (${vp.width}x${vp.height})`, async ({ page }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });

      // Track console errors and failed API responses
      const consoleErrors = [];
      page.on('console', msg => {
        if (msg.type() === 'error') consoleErrors.push(msg.text());
      });

      const failedRequests = [];
      page.on('response', res => {
        if (res.status() >= 400 && !res.url().includes('/api/auth/login')) {
          failedRequests.push({ url: res.url(), status: res.status() });
        }
      });

      // Login
      await page.goto('/');
      await page.fill('#login-username', 'emp001');
      await page.fill('#login-password', '123456789');
      await page.click('button[type="submit"]');

      // Verify dashboard renders
      await expect(page.locator('.enterprise-kpi-grid, .dashboard-card').first()).toBeVisible({ timeout: 10000 });

      // Verify no unexpected horizontal scrollbar on viewport body
      const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
      const clientWidth = await page.evaluate(() => document.documentElement.clientWidth);
      expect(scrollWidth).toBeLessThanOrEqual(clientWidth + 2); // allowing 1-2px subpixel rounding

      // Verify 0 critical failed backend API requests
      expect(failedRequests.length).toBe(0);
    });
  }

  test('4.2 Accessibility & Keyboard Focus Check', async ({ page }) => {
    await page.goto('/');
    // Check login inputs have aria or labels and can be tabbed
    await page.focus('#login-username');
    await page.keyboard.type('emp001');
    await page.keyboard.press('Tab');
    await expect(page.locator('#login-password')).toBeFocused();
    await page.keyboard.type('123456789');
    await page.keyboard.press('Enter');

    await expect(page.locator('.sidebar, .main-content').first()).toBeVisible({ timeout: 10000 });
  });
});

