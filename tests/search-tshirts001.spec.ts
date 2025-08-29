import { test, expect } from '@playwright/test';

test('Search for T-shirts and verify Faded Short Sleeve T-shirts is listed', async ({ page }) => {
  // 1. Navigate to the website
  await page.goto('http://www.automationpractice.pl/index.php');

  // 2. Search for “T-shirts”
  await page.getByRole('textbox', { name: 'Search' }).fill('T-shirts');
  await page.getByRole('textbox', { name: 'Search' }).press('Enter');

  // 3. Verify the “Faded Short Sleeve T-shirts” in the list
  // Only check for the heading inside the search results section to avoid multiple matches
  await expect(
    page.locator('#center_column').getByRole('heading', { name: 'Faded Short Sleeve T-shirts' })
  ).toBeVisible();
});
