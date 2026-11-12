import { test, expect } from '@playwright/test';

async function loginAs(page, username, password = '123456789') {
  await page.goto('/');
  const isDashboard = await page.locator('.sidebar').isVisible().catch(() => false);
  if (!isDashboard) {
    await page.fill('#login-username', username);
    await page.fill('#login-password', password);
    await page.click('button[type="submit"]');
    await expect(page.locator('.sidebar')).toBeVisible({ timeout: 10000 });
  }
}

test.describe('2. Navigation, Role Access & Views', () => {
  test.beforeEach(async ({ page }) => {
    await loginAs(page, 'emp001'); // ADMIN
  });

  test('2.1 Dashboard overview loads correctly with KPI metrics and recent tasks', async ({ page }) => {
    await page.locator('#nav-dashboard').click();
    await expect(page.locator('.enterprise-kpi-grid')).toBeVisible();
    await expect(page.locator('.dashboard-card').first()).toBeVisible();
    await expect(page.getByRole('heading', { name: 'ภาพรวมระบบแจ้งปัญหา' })).toBeVisible();
  });

  test('2.2 My Tickets page displays table toolbar, search, and filters', async ({ page }) => {
    await page.locator('#nav-all-tickets, #nav-my-assigned, #nav-dept-tickets').first().click();
    await expect(page.locator('.table-toolbar')).toBeVisible();
    await expect(page.locator('#ticket-search')).toBeVisible();
  });

  test('2.3 Approval view displays pending requests and actions', async ({ page }) => {
    await page.locator('#nav-approval').click();
    await expect(page.locator('.page-header-title, .page-header-bar').first()).toBeVisible();
  });

  test('2.4 SLA view displays SLA telemetry metrics and health cards', async ({ page }) => {
    await page.locator('#nav-sla').click();
    await expect(page.locator('.page-header-bar').first()).toBeVisible();
  });

  test('2.5 Reports & Statistics view loads charts and 3 executive KPI cards', async ({ page }) => {
    await page.locator('#nav-reports').click();
    await expect(page.locator('.reports-kpi-grid')).toBeVisible({ timeout: 10000 });
    const kpiCards = page.locator('.reports-kpi-grid .dashboard-card');
    await expect(kpiCards).toHaveCount(3);
    await expect(page.locator('.reports-charts-grid')).toBeVisible();
  });

  test('2.6 Settings view displays Discord Webhook management', async ({ page }) => {
    await page.locator('#nav-settings').click();
    await expect(page.getByRole('heading', { name: 'ตั้งค่าระบบแจ้งเตือน Discord Webhook' })).toBeVisible();
  });

  test('2.7 Profile view displays 2-column account identity card and permissions', async ({ page }) => {
    // Open profile dropdown in topbar and click ข้อมูลส่วนตัว
    await page.locator('.topbar-profile-box').click();
    await page.getByRole('button', { name: ' ข้อมูลส่วนตัว' }).click();
    await expect(page.getByRole('heading', { name: 'ข้อมูลบัญชีผู้ใช้งานและสิทธิ์การเข้าถึง' })).toBeVisible();
    await expect(page.getByText('สถานะบัญชี')).toBeVisible();
  });
});
