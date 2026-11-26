
import { test as base, expect } from '@playwright/test';

import { LoginPage } from '../pages/loginpapes';
import { ProductListPage } from '../pages/productListpagename';

type MyFixtures = {
    loginPage: LoginPage;
    productListPage: ProductListPage;
};

export const test = base.extend<MyFixtures>({

    loginPage: async ({ page }, use) => {
        await use(new LoginPage(page));
    },

    productListPage: async ({ page }, use) => {
        await use(new ProductListPage(page));
    },

})

export { expect };
