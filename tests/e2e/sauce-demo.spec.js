const {test, expect} = require('@playwright/test');
const LoginPage = require('../page-objects/login.page.js');
const ProductPage = require('../page-objects/product.page.js');
const loginCredentials = require('../fixtures/login-credentials.json');
const productsData = require('../fixtures/products-data.json');

test.describe('Sauce Demo E2E Tests', () => {
    test.beforeEach(async ({page}) => {
        console.log('WHEN User navigates to the application home page');
        const loginPage = new LoginPage(page);
        await loginPage.visit()
        console.log('AND enters correct username and password');
        await loginPage.login(loginCredentials.validUser.username, loginCredentials.validUser.password);
    });

    test.describe('Products Tests', () => {
        test('Scenario 1: Verify Inventory Items', async ({page}) => {
            const productPage = new ProductPage(page);
            console.log(`THEN There are ${productsData.products.length} elements presented at the page`);
            await expect(productPage.inventoryItems.first()).toBeVisible();
            await expect(productPage.inventoryItems).toHaveCount(productsData.products.length);
            const count = await productPage.inventoryItems.count();
            for (let i = 0; i < count; i++) {
                console.log(`AND Data about the product #${i + 1} is correctly presented`);
                const item = productPage.inventoryItems.nth(i);
                await item.scrollIntoViewIfNeeded();
                await expect(productPage.getProductItemNameElement(item))
                    .toHaveText(productsData.products[i].name);
                await expect(productPage.getProductDescriptionElement(item))
                    .toHaveText(productsData.products[i].description);
                await expect(productPage.getProductPriceElement(item))
                    .toHaveText(productsData.products[i].price);
            }
        });

        test('Scenario 2: Add Item to Cart', async ({page}) => {
            const PRODUCT_NUMBER_TO_ADD = 3;
            for (let productIndex = 0; productIndex < PRODUCT_NUMBER_TO_ADD; productIndex++) {
                console.log(`WHEN User adds the product #${productIndex + 1} into the bucket`);
                const productPage = new ProductPage(page);
                await productPage.addProductToCardByIndex(productIndex);
                console.log(`THEN cart badge correctly displays the number ${productIndex + 1}`)
                await expect(productPage.shoppingCartBadge)
                    .toHaveText((productIndex + 1).toString())
            }
        });
    });
});