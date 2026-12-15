import { test, expect } from '../../fixtures/advertisements.fixture.js';
import { MainPage } from '../../pages/mainPage.js';
import { CreateAdPage } from '../../pages/createAdPage.js';
import { MyAdsPage } from '../../pages/myAdsPage.js';
import { AdPage } from '../../pages/adPage.js';
import { LoginPage } from '../../pages/loginPage.js';
import { TEST_PHOTO_PATH } from '../../helpers/advertisements.js';
import { buildAdvertisement, formatPrice } from '../../helpers/testData.js';

test.describe('Публикация объявления', () => {
  test('опубликованное объявление видно в профиле, поиске и карточке', async ({ authedPage, createdAds }) => {
    const ad = buildAdvertisement();
    const mainPage = new MainPage(authedPage);
    const createAdPage = new CreateAdPage(authedPage);
    const myAdsPage = new MyAdsPage(authedPage);
    const adPage = new AdPage(authedPage);

    await mainPage.openCreateAdForm();
    await createAdPage.fill({ ...ad, photo: TEST_PHOTO_PATH });
    await createAdPage.submit();

    await expect.poll(() => createdAds.ids.size, { message: 'Объявление создано на сервере' }).toBe(1);

    await mainPage.openMyAdsFromMenu();
    await expect(myAdsPage.heading).toHaveText('Мои объявления');
    await expect(myAdsPage.cardTitle(ad.title)).toHaveText(ad.title);

    await mainPage.open();
    await mainPage.search(ad.title);
    await expect(mainPage.cardTitle(ad.title)).toHaveText(ad.title);

    await mainPage.openCard(ad.title);
    await expect(adPage.title).toHaveText(ad.title);
    await expect(adPage.description).toHaveText(ad.description);
    await expect(adPage.price).toHaveText(formatPrice(ad.price));
    await expect(adPage.quantity).toHaveText(`В наличии ${ad.quantity} шт.`);
    await expect(adPage.photo(ad.title)).toBeVisible();
  });

  test('пустая форма показывает ошибки обязательных полей', async ({ authedPage, createdAds }) => {
    const createAdPage = new CreateAdPage(authedPage);
    await createAdPage.open();

    await createAdPage.submit();

    await expect(authedPage).toHaveURL(/\/advertisements\/create$/);
    await expect(createAdPage.form).toBeVisible();
    await expect(createAdPage.titleError).toHaveText('Введите название объявления');
    await expect(createAdPage.descriptionError).toHaveText('Добавьте описание');
    await expect(createAdPage.photoError).toHaveText('Загрузите хотя бы одну фотографию');
    expect(createdAds.createRequests, 'Запрос на создание объявления не должен отправляться').toHaveLength(0);
  });

  test('цена больше 1 000 000 ₽ не проходит валидацию', async ({ authedPage, createdAds }) => {
    const ad = buildAdvertisement({ price: 1_000_001 });
    const createAdPage = new CreateAdPage(authedPage);
    await createAdPage.open();
    await createAdPage.fill({ ...ad, quantity: undefined, photo: TEST_PHOTO_PATH });

    await createAdPage.submit();

    await expect(createAdPage.priceError).toHaveText('Цена не должна превышать 1 000 000 ₽');
    await expect(createAdPage.titleInput).toHaveValue(ad.title);
    await expect(createAdPage.descriptionInput).toHaveValue(ad.description);
    await expect(createAdPage.priceInput).toHaveValue(String(ad.price));
    await expect(createAdPage.photoPreview).toBeVisible();
    expect(createdAds.createRequests, 'Запрос на создание объявления не должен отправляться').toHaveLength(0);
  });

  test('количество больше 100 не проходит валидацию', async ({ authedPage, createdAds }) => {
    const ad = buildAdvertisement({ quantity: 101 });
    const createAdPage = new CreateAdPage(authedPage);
    await createAdPage.open();
    await createAdPage.fill({ ...ad, photo: TEST_PHOTO_PATH });

    await createAdPage.submit();

    await expect(createAdPage.quantityError).toHaveText('Количество не должно превышать 100');
    await expect(createAdPage.titleInput).toHaveValue(ad.title);
    await expect(createAdPage.descriptionInput).toHaveValue(ad.description);
    await expect(createAdPage.priceInput).toHaveValue(String(ad.price));
    await expect(createAdPage.quantityInput).toHaveValue(String(ad.quantity));
    await expect(createAdPage.photoPreview).toBeVisible();
    expect(createdAds.createRequests, 'Запрос на создание объявления не должен отправляться').toHaveLength(0);
  });

  test('гостя со страницы создания переводит на вход', async ({ page }) => {
    const createAdPage = new CreateAdPage(page);
    const loginPage = new LoginPage(page);

    await createAdPage.open();

    await expect(page).toHaveURL(/\/auth\/login$/);
    await expect(loginPage.heading).toBeVisible();
  });
});
