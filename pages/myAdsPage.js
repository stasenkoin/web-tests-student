import { BasePage } from './basePage.js';

export class MyAdsPage extends BasePage {
  constructor(page) {
    super(page);
    this.heading = page.locator('[data-marker="my-ads-title"]');
    this.cardTitles = page.locator('[data-marker="my-ad-card-title"]');
  }

  async open() {
    await super.open('/my/advertisements');
  }

  cardTitle(title) {
    return this.cardTitles.getByText(title, { exact: true });
  }
}
