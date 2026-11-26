import { test, expect } from '@playwright/test';

test.beforeAll(async () => {
    console.log('Before All');
});

test.beforeEach(async ({ page }) => {
    console.log('Before Each');

    await page.goto('https://www.saucedemo.com/');
});

test('Test Case 1', async ({ page }) => {
    console.log('Test Case 1');
});

test('Test Case 2', async ({ page }) => {
    console.log('Test Case 2');
});

test.afterEach(async () => {
    console.log('After Each');
});

test.afterAll(async () => {
    console.log('After All');
});