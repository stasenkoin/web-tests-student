import { test, expect } from '../../fixtures/auth.fixture.js';
import { MainPage } from '../../pages/mainPage.js';
import { LoginPopupPage } from '../../pages/loginPopupPage.js';
import { ProfilePage } from '../../pages/profilePage.js';
import { loadCredentials } from '../../configs/environment.js';

test.describe('Гость: форма входа', () => {
  test.beforeEach(async ({ page }) => {
    const mainPage = new MainPage(page);
    await mainPage.open();
    await mainPage.openLoginForm();
  });

  test('пустая форма показывает ошибки email и пароля', async ({ page }) => {
    const loginPopup = new LoginPopupPage(page);

    await loginPopup.submit();

    await expect(loginPopup.emailError).toHaveText('Email обязателен');
    await expect(loginPopup.passwordError).toHaveText('Пароль обязателен');
  });
});

test.describe('Пользователь: вход через API', () => {
  test('в профиле виден email учебного аккаунта', async ({ authedPage }) => {
    const { email } = loadCredentials();
    const mainPage = new MainPage(authedPage);
    const profilePage = new ProfilePage(authedPage);

    await mainPage.openProfileFromMenu();

    await expect(authedPage).toHaveURL(/\/my\/profile/);
    await expect(profilePage.email).toHaveText(email);
  });
});
