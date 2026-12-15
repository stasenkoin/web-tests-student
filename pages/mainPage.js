import { BasePage } from './basePage.js';

export class MainPage extends BasePage {
  constructor(page) {
    super(page);
    this.loginButton = page.locator('[data-marker="login-button-desktop"]');
    this.userMenuButton = page.locator('[data-marker="user-menu-button"]');
    this.profileLink = page.locator('[data-marker="profile-link"]');
    this.myAdsLink = page.locator('[data-marker="my-ads-dropdown-link"]');
    this.favoritesLink = page.locator('[data-marker="favorites-link"], [data-marker="favorites-link-guest"]');
    this.createAdButton = page.locator('[data-marker="create-ad-button-desktop"]');
    this.searchInput = page.locator('[data-marker="search-input"]');
    this.cards = page.locator('[data-marker="advertisement-card"]');
  }

  async open() {
    await super.open('/');
  }

  async openLoginForm() {
    await this.loginButton.click();
  }

  async openProfileFromMenu() {
    await this.userMenuButton.click();
    await this.profileLink.click();
  }

  async openMyAdsFromMenu() {
    await this.userMenuButton.click();
    await this.myAdsLink.click();
    await this.page.waitForURL('**/my/advertisements');
  }

  async openFavorites() {
    await this.favoritesLink.click();
    await this.page.waitForURL('**/favorites');
  }

  async openCreateAdForm() {
    await this.createAdButton.click();
  }

  async search(text) {
    await this.searchInput.fill(text);
  }

  card(title) {
    return this.cards.filter({
      has: this.page.locator('[data-marker="ad-card-title"]').getByText(title, { exact: true }),
    });
  }

  cardTitle(title) {
    return this.card(title).locator('[data-marker="ad-card-title"]');
  }

  favoriteButton(title) {
    return this.card(title).locator('[data-marker="favorite-button"]');
  }

  async toggleFavorite(title) {
    await this.favoriteButton(title).click();
  }

  async openCard(title) {
    await this.cardTitle(title).click();
  }
}
