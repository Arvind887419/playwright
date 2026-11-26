
import { test, expect } from '@playwright/test';

// HOOK
test.beforeEach(async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.getByPlaceholder('Username')
        .fill('standard_user');

    await page.getByPlaceholder('Password')
        .fill('secret_sauce');

    await page.getByRole('button', { name: 'Login' }).click();

});

// TEST CASE 1
test('Login Test', async ({ page }) => {

    await expect(page).toHaveURL(
        'https://www.saucedemo.com/inventory.html'
    );

});

// TEST CASE 2
test('Products Test', async ({ page }) => {

    await expect(page.getByText('Products')).toBeVisible();

});

// TEST CASE 3
test('Add To Cart Test', async ({ page }) => {

    await page.getByRole('button', {
        name: 'Add to cart'
    }).click();

});
