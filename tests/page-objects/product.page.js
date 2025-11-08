const { expect } = require('@playwright/test');

class ProductPage {
  constructor(page) {
    this.page = page;
    this.inventoryContainer = page.locator('#inventory_container');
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
        await item.getByRole('button', { name: 'Add to cart' }).click();
    }


  async addProductToCart(productName) {
    const productItem = this.inventoryItems.filter({ hasText: productName });
    const addButton = productItem.locator('button[data-test*="add-to-cart"]');
    await addButton.click();
  }

  async removeProductFromCart(productName) {
    const productItem = this.inventoryItems.filter({ hasText: productName });
    const removeButton = productItem.locator('button[data-test*="remove"]');
    await removeButton.click();
  }

  async verifyCartBadgeCount(count) {
    await expect(this.shoppingCartBadge).toBeVisible();
    await expect(this.shoppingCartBadge).toHaveText(count.toString());
  }

  async verifyCartBadgeNotExists() {
    await expect(this.shoppingCartBadge).not.toBeVisible();
  }

  async openCart() {
    await this.shoppingCartLink.click();
  }

  async sortProducts(sortOption) {
    await this.sortDropdown.selectOption(sortOption);
  }

  async verifyProductName(productIndex, expectedName) {
    await expect(this.productNames.nth(productIndex)).toContainText(expectedName);
  }

  async verifyProductPrice(productIndex, expectedPrice) {
    await expect(this.productPrices.nth(productIndex)).toContainText(expectedPrice);
  }
}

module.exports = ProductPage;


