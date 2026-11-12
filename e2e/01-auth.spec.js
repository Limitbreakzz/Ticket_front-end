import { test, expect } from '@playwright/test';

test.describe('1. Authentication & Session Flow', () => {
  test('1.1 Should display login page with accessible inputs', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('#login-username')).toBeVisible();
    await expect(page.locator('#login-password')).toBeVisible();
    await expect(page.locator('button[type="submit"]')).toBeVisible();
  });

  test('1.2 Should show validation error when submitting empty fields', async ({ page }) => {
    await page.goto('/');
    // Remove HTML5 required to test JS validation
    await page.evaluate(() => {
      document.querySelector('#login-username')?.removeAttribute('required');
      document.querySelector('#login-password')?.removeAttribute('required');
    });
    await page.click('button[type="submit"]');
    await expect(page.getByText('กรุณากรอกชื่อผู้ใช้และรหัสผ่าน')).toBeVisible();
  });

  test('1.3 Should reject invalid credentials', async ({ page }) => {
    await page.goto('/');
    await page.fill('#login-username', 'invalid_user_999');
    await page.fill('#login-password', 'wrongpassword');
    await page.click('button[type="submit"]');
    await expect(page.getByText(/เข้าสู่ระบบล้มเหลว|ไม่พบ|ไม่ถูกต้อง/i)).toBeVisible({ timeout: 8000 });
  });

  test('1.4 Should successfully login as ADMIN (emp001) and persist session', async ({ page }) => {
    await page.goto('/');
    await page.fill('#login-username', 'emp001');
    await page.fill('#login-password', '123456789');
    await page.click('button[type="submit"]');

    // Should navigate into dashboard and see topbar profile
    await expect(page.locator('.sidebar')).toBeVisible({ timeout: 10000 });
    await expect(page.locator('.topbar')).toBeVisible();
    await expect(page.locator('.page-header-title, .page-header-bar')).toBeVisible();

    // Verify token exists in localStorage
    const token = await page.evaluate(() => localStorage.getItem('jwt_token'));
    expect(token).toBeTruthy();

    // Verify session persistence upon reload
    await page.reload();
    await expect(page.locator('.sidebar')).toBeVisible();
    await expect(page.locator('#login-username')).not.toBeVisible();
  });

  test('1.5 Should successfully logout and clear session', async ({ page }) => {
    await page.goto('/');
    await page.fill('#login-username', 'emp001');
    await page.fill('#login-password', '123456789');
    await page.click('button[type="submit"]');
    await expect(page.locator('.sidebar')).toBeVisible({ timeout: 10000 });

    // Open topbar profile dropdown and click ออกจากระบบ
    await page.locator('.topbar-profile-box').click();
    const logoutBtn = page.getByRole('button', { name: ' ออกจากระบบ' });
    await expect(logoutBtn).toBeVisible({ timeout: 5000 });
    await logoutBtn.click();

    await expect(page.locator('#login-username')).toBeVisible({ timeout: 8000 });
    const token = await page.evaluate(() => localStorage.getItem('jwt_token'));
    expect(token).toBeFalsy();
  });
});

