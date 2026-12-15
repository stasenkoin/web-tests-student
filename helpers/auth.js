import { expect } from '@playwright/test';

export async function login(request, { email, password }) {
  const response = await request.post('/api/v1/auth/login', {
    data: { email, password },
  });

  expect(response.ok(), `Вход через API вернул статус ${response.status()}`).toBeTruthy();

  const { user, token } = await response.json();
  return { user, token };
}

export async function applyAuthToLocalStorage(page, { user, token }) {
  await page.addInitScript(({ user, token }) => {
    localStorage.setItem('auth-storage', JSON.stringify({ state: { user, token }, version: 0 }));
    localStorage.setItem('auth_user', JSON.stringify(user));
    localStorage.setItem('auth_token', token);
  }, { user, token });

  await page.goto('/', { waitUntil: 'domcontentloaded' });
}
