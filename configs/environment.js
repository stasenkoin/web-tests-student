import fs from 'node:fs';

if (fs.existsSync('.env')) {
  process.loadEnvFile('.env');
}

export const BASE_URL = process.env.BASE_URL || 'https://testboard.avito.com';

export function loadCredentials() {
  const email = process.env.E2E_USER_EMAIL;
  const password = process.env.E2E_USER_PASSWORD;

  if (!email || !password) {
    throw new Error('Заполните E2E_USER_EMAIL и E2E_USER_PASSWORD в файле .env (образец — .env.example)');
  }

  return { email, password };
}
