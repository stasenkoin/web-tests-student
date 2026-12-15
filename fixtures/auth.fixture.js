import { test as base, expect } from '@playwright/test';
import { loadCredentials } from '../configs/environment.js';
import { login, applyAuthToLocalStorage } from '../helpers/auth.js';

export const test = base.extend({
  apiAuth: async ({ request }, use) => {
    await use(await login(request, loadCredentials()));
  },

  authedPage: async ({ apiAuth, page }, use) => {
    await applyAuthToLocalStorage(page, apiAuth);
    await use(page);
  },
});

export { expect };
