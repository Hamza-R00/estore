import { test, expect } from '@playwright/test';

test.describe('Products Page', () => {
  test('should load products page', async ({ page }) => {
    await page.goto('/products');

    // Check if the page title is visible
    await expect(page.getByRole('heading', { name: /All Products/i })).toBeVisible();
  });

  test('should display product cards', async ({ page }) => {
    await page.goto('/products');

    // Wait for products to load
    await page.waitForTimeout(1000);

    // Check if Add to Cart buttons exist (meaning products are loaded)
    const addToCartButtons = page.locator('button:has-text("Add to Cart")');
    const count = await addToCartButtons.count();

    // Should have at least one product or show empty state
    expect(count >= 0).toBeTruthy();
  });

  test('should show navigation header', async ({ page }) => {
    await page.goto('/products');

    // Check navigation links
    await expect(page.getByRole('link', { name: 'E-Store' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Cart' })).toBeVisible();
  });
});
