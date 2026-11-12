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

test.describe('3. Ticket Workflow & Modals', () => {
  test.beforeEach(async ({ page }) => {
    await loginAs(page, 'emp001');
  });

  test('3.1 Should open and close create ticket modal', async ({ page }) => {
    await page.getByRole('button', { name: '+ แจ้งปัญหา' }).click();
    await expect(page.getByRole('heading', { name: 'แจ้งปัญหา / ขอรับบริการ' })).toBeVisible({ timeout: 5000 });

    await page.getByRole('button', { name: 'ยกเลิก' }).click();
    await expect(page.getByRole('heading', { name: 'แจ้งปัญหา / ขอรับบริการ' })).not.toBeVisible();
  });

  test('3.2 Should validate ticket creation required fields', async ({ page }) => {
    await page.getByRole('button', { name: '+ แจ้งปัญหา' }).click();
    await expect(page.getByRole('heading', { name: 'แจ้งปัญหา / ขอรับบริการ' })).toBeVisible({ timeout: 5000 });

    // Submit without required fields
    await page.getByRole('button', { name: 'ส่งเรื่องแจ้งปัญหา' }).click();

    // Verify modal remains open because validation blocked submission
    await expect(page.getByRole('heading', { name: 'แจ้งปัญหา / ขอรับบริการ' })).toBeVisible();

    // Cancel modal
    await page.getByRole('button', { name: 'ยกเลิก' }).click();
  });

  test('3.3 Should open ticket detail view upon clicking ticket row or navigating to ticket URL', async ({ page }) => {
    await page.locator('#nav-all-tickets, #nav-my-assigned').first().click();
    await expect(page.locator('.table-toolbar')).toBeVisible();

    // Click first ticket row id
    const ticketRow = page.locator('.table-card tbody tr[id^="row-"]').first();
    await expect(ticketRow).toBeVisible({ timeout: 5000 });
    const rowId = await ticketRow.getAttribute('id');
    const ticketId = rowId?.replace('row-', '');

    // Click row to navigate to /tickets/:id
    await ticketRow.click();
    await page.waitForURL(new RegExp(`/tickets/${ticketId}`), { timeout: 8000 });

    // Detail view should render
    await expect(page.locator('.full-screen-detail-view')).toBeVisible({ timeout: 8000 });
    await expect(page.locator('.detail-close-btn')).toBeVisible();

    // Close detail view
    await page.locator('.detail-close-btn').click();
    await expect(page.locator('.full-screen-detail-view')).not.toBeVisible();
  });

  test('3.4 Should test search and filter debouncing in ticket table', async ({ page }) => {
    await page.locator('#nav-all-tickets, #nav-my-assigned').first().click();
    await expect(page.locator('#ticket-search')).toBeVisible();

    // Type query into search
    await page.fill('#ticket-search', 'ERP');
    await page.waitForTimeout(600); // debounce wait

    // Clear filter
    const clearBtn = page.locator('#clear-filters');
    if (await clearBtn.isEnabled().catch(() => false)) {
      await clearBtn.click();
      await expect(page.locator('#ticket-search')).toHaveValue('');
    }
  });
});
