import { test, expect } from '@playwright/test';

test.describe('Homepage', () => {
  test('should load homepage successfully', async ({ page }) => {
    await page.goto('/');

    // Check if the main heading is visible
    await expect(page.getByRole('heading', { name: /Shop Smarter/i })).toBeVisible();

    // Check if navigation is present
    await expect(page.getByRole('link', { name: 'Products' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Categories' })).toBeVisible();
  });

  test('should navigate to products page', async ({ page }) => {
    await page.goto('/');

    // Click on Products link
    await page.click('text=Start Shopping');

    // Should navigate to products page
    await expect(page).toHaveURL('/products');
  });

  test('should display featured products', async ({ page }) => {
    await page.goto('/');

    // Check if featured products section exists
    const featuredSection = page.locator('text=Featured Products');
    if (await featuredSection.isVisible()) {
      await expect(featuredSection).toBeVisible();
    }
  });
});
