import { BasePage } from './basePage.js';

export class CreateAdPage extends BasePage {
  constructor(page) {
    super(page);
    this.form = page.locator('[data-marker="create-ad-form"]');
    this.titleInput = page.locator('[data-marker="title-input"]');
    this.descriptionInput = page.locator('[data-marker="description-input"]');
    this.priceInput = page.locator('[data-marker="price-input"]');
    this.photoInput = page.locator('[data-marker="photo-input"]');
    this.photoPreview = page.locator('[data-marker="new-photo-preview-0"]');
    this.quantityToggle = page.locator('[data-marker="quantity-toggle"]');
    this.quantityInput = page.locator('[data-marker="quantity-input"]');
    this.submitButton = page.locator('[data-marker="submit-button"]');
    this.titleError = page.locator('[data-marker="title-error"]');
    this.descriptionError = page.locator('[data-marker="description-error"]');
    this.photoError = page.locator('[data-marker="photo-error"]');
    this.priceError = page.locator('[data-marker="price-error"]');
    this.quantityError = page.locator('[data-marker="quantity-error"]');
  }

  async open() {
    await super.open('/advertisements/create');
  }

  async uploadPhoto(filePath) {
    await this.photoInput.setInputFiles(filePath);
    await this.photoPreview.waitFor();
  }

  async setQuantity(quantity) {
    await this.quantityToggle.click();
    await this.quantityInput.fill(String(quantity));
  }

  async fill({ title, description, price, quantity, photo }) {
    await this.titleInput.fill(title);
    await this.descriptionInput.fill(description);
    await this.priceInput.fill(String(price));
    await this.uploadPhoto(photo);
    if (quantity !== undefined) {
      await this.setQuantity(quantity);
    }
  }

  async submit() {
    await this.submitButton.click();
  }
}
