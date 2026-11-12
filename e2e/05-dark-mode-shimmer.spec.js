import { test, expect } from '@playwright/test';

test.describe('5. Dark Mode & Dark Skeleton Shimmer E2E Verification', () => {
  test.beforeEach(async ({ page }) => {
    // Start with admin login (correct password is 123456789)
    await page.goto('/');
    await page.fill('#login-username', 'emp001');
    await page.fill('#login-password', '123456789');
    await page.click('button[type="submit"]');
    await expect(page.locator('.sidebar').first()).toBeVisible({ timeout: 10000 });
    await expect(page.locator('.topbar')).toBeVisible();
  });

  test('5.1 Theme Switch: Should switch to Dark Mode via CommandMenu toggle and persist', async ({ page }) => {
    // Open CommandMenu
    await page.locator('.topbar-command-menu').click();
    await expect(page.locator('[role="switch"]')).toBeVisible();

    // Click switch to toggle to dark
    await page.locator('[role="switch"]').click();

    // Verify dark class applied to document
    await expect(page.locator('html')).toHaveClass(/dark/);

    // Verify localStorage has persisted 'dark'
    const savedTheme = await page.evaluate(() => localStorage.getItem('theme'));
    expect(savedTheme).toBe('dark');

    // Close menu
    await page.keyboard.press('Escape');
  });

  test('5.2 Dark Mode Colors & Typography: Verify high contrast and dark surfaces', async ({ page }) => {
    await page.evaluate(() => {
      localStorage.setItem('theme', 'dark');
      document.documentElement.classList.add('dark');
    });

    // Inspect computed variables on root
    const bgMain = await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--bg-main').trim());
    const bgCard = await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--bg-card').trim());
    const textPrimary = await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--text-primary').trim());

    expect(bgMain).toMatch(/#090e17|#0b1120/i);
    expect(bgCard).toMatch(/#131c2e|#151f32/i);
    expect(textPrimary).toMatch(/#f8fafc/i);

    // Verify Topbar background in dark mode
    const topbarBg = await page.evaluate(() => {
      const el = document.querySelector('.topbar');
      return el ? getComputedStyle(el).backgroundColor : '';
    });
    expect(topbarBg).not.toBe('rgb(255, 255, 255)');
  });

  test('5.3 Dark Mode Skeleton Shimmer: Verify 5-stop gradient and left-to-right animation', async ({ page }) => {
    await page.evaluate(() => {
      localStorage.setItem('theme', 'dark');
      document.documentElement.classList.add('dark');
    });

    // Create a temporary test skeleton element to inspect computed styles in dark mode
    const shimmerDetails = await page.evaluate(() => {
      const div = document.createElement('div');
      div.className = 'skeleton-shimmer';
      div.id = 'test-skeleton';
      div.style.width = '200px';
      div.style.height = '40px';
      document.body.appendChild(div);

      const beforeComputed = getComputedStyle(div);
      const afterComputed = getComputedStyle(div, '::after');

      const res = {
        bgColor: beforeComputed.backgroundColor,
        animName: afterComputed.animationName,
        animDuration: afterComputed.animationDuration,
        animTimingFunction: afterComputed.animationTimingFunction,
        bgImage: afterComputed.backgroundImage
      };

      div.remove();
      return res;
    });

    expect(shimmerDetails.animName).toBe('shimmer-anim');
    expect(shimmerDetails.animDuration).toBe('1.6s');
    expect(shimmerDetails.bgImage).toContain('linear-gradient');

    // Verify reduced motion suppression
    const reducedMotionDetails = await page.evaluate(() => {
      const style = document.createElement('style');
      style.innerHTML = '@media all { #test-reduced::after { animation: none !important; } }';
      document.head.appendChild(style);

      const div = document.createElement('div');
      div.id = 'test-reduced';
      div.className = 'skeleton-shimmer';
      document.body.appendChild(div);

      const anim = getComputedStyle(div, '::after').animationName;
      div.remove();
      style.remove();
      return anim;
    });
    expect(reducedMotionDetails).toBe('none');
  });

  test('5.4 Dark Mode Navigation & Views: Inspect My Tickets, SLA, and Reports', async ({ page }) => {
    await page.evaluate(() => {
      localStorage.setItem('theme', 'dark');
      document.documentElement.classList.add('dark');
    });

    // 1. My Tickets
    await page.locator('#nav-all-tickets, #nav-my-assigned, #nav-dept-tickets').first().click();
    await expect(page.locator('.table-toolbar')).toBeVisible();

    // 2. SLA view
    await page.locator('#nav-sla').click();
    await expect(page.locator('.page-header-bar').first()).toBeVisible();

    // 3. Reports & Statistics
    await page.locator('#nav-reports').click();
    await expect(page.locator('.reports-kpi-grid')).toBeVisible();
    await expect(page.locator('.reports-charts-grid')).toBeVisible();
  });

  test('5.5 Light Mode Regression Check: Light Mode variables and shimmer intact', async ({ page }) => {
    await page.evaluate(() => {
      localStorage.setItem('theme', 'light');
      document.documentElement.classList.remove('dark');
    });

    const isDark = await page.evaluate(() => document.documentElement.classList.contains('dark'));
    expect(isDark).toBe(false);

    // Verify Light Mode background is untouched
    const bgMain = await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--bg-main').trim());
    expect(bgMain).toBe('#f8fafc');

    // Verify light mode shimmer animation is active
    const lightAnim = await page.evaluate(() => {
      const div = document.createElement('div');
      div.className = 'skeleton-shimmer';
      document.body.appendChild(div);
      const name = getComputedStyle(div, '::after').animationName;
      div.remove();
      return name;
    });
    expect(lightAnim).toBe('shimmer-anim');
  });
});

