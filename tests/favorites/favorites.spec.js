import { test, expect } from '../../fixtures/advertisements.fixture.js';
import { MainPage } from '../../pages/mainPage.js';
import { FavoritesPage } from '../../pages/favoritesPage.js';

test.describe('Избранное гостя', () => {
  test('первое открытие избранного показывает пустой список', async ({ page }) => {
    const favoritesPage = new FavoritesPage(page);

    await favoritesPage.open();

    await expect(favoritesPage.heading).toHaveText('Избранное');
    await expect(favoritesPage.emptyMessage).toBeVisible();
    await expect(favoritesPage.cards).toHaveCount(0);
  });

  test('сердечко в каталоге добавляет объявление в избранное', async ({ page, seedAds }) => {
    const [ad] = await seedAds(1);
    const mainPage = new MainPage(page);
    const favoritesPage = new FavoritesPage(page);
    await mainPage.open();
    await mainPage.search(ad.title);

    await mainPage.toggleFavorite(ad.title);
    await expect(mainPage.favoriteButton(ad.title)).toHaveAttribute('aria-pressed', 'true');
    await mainPage.openFavorites();

    await expect(favoritesPage.cards).toHaveCount(1);
    await expect(favoritesPage.cardTitle(ad.title)).toHaveText(ad.title);
    await expect(favoritesPage.cardLink(ad.title)).toHaveAttribute('href', `/advertisements/${ad.id}`);
  });

  test('избранное сохраняется после обновления страницы', async ({ page, seedAds }) => {
    const [ad] = await seedAds(1);
    const mainPage = new MainPage(page);
    const favoritesPage = new FavoritesPage(page);
    await mainPage.open();
    await mainPage.search(ad.title);
    await mainPage.toggleFavorite(ad.title);
    await mainPage.openFavorites();
    await expect(favoritesPage.cardTitle(ad.title)).toHaveText(ad.title);

    await favoritesPage.reload();

    await expect(favoritesPage.cards).toHaveCount(1);
    await expect(favoritesPage.cardTitle(ad.title)).toHaveText(ad.title);
    await expect(favoritesPage.favoriteButton(ad.title)).toHaveAttribute('aria-pressed', 'true');
  });

  test('сердечко в избранном убирает объявление', async ({ page, seedAds }) => {
    const [ad] = await seedAds(1);
    const mainPage = new MainPage(page);
    const favoritesPage = new FavoritesPage(page);
    await mainPage.open();
    await mainPage.search(ad.title);
    await mainPage.toggleFavorite(ad.title);
    await mainPage.openFavorites();
    await expect(favoritesPage.cardTitle(ad.title)).toHaveText(ad.title);

    await favoritesPage.toggleFavorite(ad.title);

    await expect(favoritesPage.cards).toHaveCount(0);
    await expect(favoritesPage.emptyMessage).toBeVisible();
    await mainPage.open();
    await mainPage.search(ad.title);
    await expect(mainPage.favoriteButton(ad.title)).toHaveAttribute('aria-pressed', 'false');
  });

  test('поиск по избранному без совпадений показывает пустой список', async ({ page, seedAds }) => {
    const ads = await seedAds(2);
    const mainPage = new MainPage(page);
    const favoritesPage = new FavoritesPage(page);
    await mainPage.open();
    for (const ad of ads) {
      await mainPage.search(ad.title);
      await mainPage.toggleFavorite(ad.title);
      await expect(mainPage.favoriteButton(ad.title)).toHaveAttribute('aria-pressed', 'true');
    }
    await mainPage.openFavorites();
    await expect(favoritesPage.cards).toHaveCount(2);

    await favoritesPage.search('несуществующееслово');

    await expect(favoritesPage.cards).toHaveCount(0);
    await expect(favoritesPage.emptyMessage).toBeVisible();

    await favoritesPage.clearSearch();

    await expect(favoritesPage.cards).toHaveCount(2);
    for (const ad of ads) {
      await expect(favoritesPage.cardTitle(ad.title)).toHaveText(ad.title);
      await expect(favoritesPage.favoriteButton(ad.title)).toHaveAttribute('aria-pressed', 'true');
    }
  });
});
