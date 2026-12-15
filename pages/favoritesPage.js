import { BasePage } from './basePage.js';

export class FavoritesPage extends BasePage {
  constructor(page) {
    super(page);
    this.heading = page.locator('[data-marker="favorites-title"]');
    this.emptyMessage = page.getByText('В избранном пока пусто', { exact: true });
    this.searchInput = page.locator('[data-marker="favorites-search"]');
    this.cards = page.locator('[data-marker="advertisement-card"]');
  }

  async open() {
    await super.open('/favorites');
  }

  async search(text) {
    await this.searchInput.fill(text);
  }

  async clearSearch() {
    await this.searchInput.clear();
  }

  async reload() {
    await this.page.reload();
  }

  card(title) {
    return this.cards.filter({
      has: this.page.locator('[data-marker="ad-card-title"]').getByText(title, { exact: true }),
    });
  }

  cardTitle(title) {
    return this.card(title).locator('[data-marker="ad-card-title"]');
  }

  cardLink(title) {
    return this.card(title).locator('a').first();
  }

  favoriteButton(title) {
    return this.card(title).locator('[data-marker="favorite-button"]');
  }

  async toggleFavorite(title) {
    await this.favoriteButton(title).click();
  }
}
