const {expect} = require('@playwright/test');

class ProductPage {
    constructor(page) {
        this.page = page;
        this.inventoryItems = page.locator('[data-test="inventory-list"] [data-test="inventory-item"]');
        this.shoppingCartBadge = page.locator('.shopping_cart_badge');
        this.shoppingCartLink = page.locator('.shopping_cart_link');
        this.sortDropdown = page.locator('[data-test="product_sort_container"]');
        this.productNames = page.locator('.inventory_item_name');
        this.productPrices = page.locator('.inventory_item_price');
        this.addToCartButtons = page.locator('button[data-test*="add-to-cart"]');
        this.removeButtons = page.locator('button[data-test*="remove"]');
    }

    getProductItemNameElement(item) {
        return item.locator('[data-test="inventory-item-name"]');
    }

    getProductDescriptionElement(item) {
        return item.locator('[data-test="inventory-item-desc"]');
    }

    getProductPriceElement(item) {
        return item.locator('[data-test="inventory-item-price"]');
    }

    async addProductToCardByIndex(index) {
        const item = this.inventoryItems.nth(index);
        await item.getByRole('button', {name: 'Add to cart'}).click();
    }

    async addProductToCartByName(productName) {
        const productItem = this.inventoryItems.filter({hasText: productName});
        const addButton = productItem.locator('button[data-test*="add-to-cart"]');
        await addButton.click();
    }
}

module.exports = ProductPage;


