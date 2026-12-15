import fs from 'node:fs';
import path from 'node:path';
import { expect } from '@playwright/test';

export const TEST_PHOTO_PATH = path.resolve('assets/test-photo.png');

const authHeader = (token) => ({ Authorization: `Bearer ${token}` });

export function isCreateAdvertisementRequest(request) {
  return request.method() === 'POST' && new URL(request.url()).pathname === '/api/v1/advertisement';
}

export async function createAdvertisement(request, { token }, { title, description, price, quantity }) {
  const response = await request.post('/api/v1/advertisement', {
    headers: authHeader(token),
    multipart: {
      title,
      description,
      price: String(price),
      quantity: String(quantity),
      photos: {
        name: 'test-photo.png',
        mimeType: 'image/png',
        buffer: fs.readFileSync(TEST_PHOTO_PATH),
      },
    },
  });

  expect(response.status(), `Создание объявления «${title}» через API`).toBe(201);
  return response.json();
}

export async function getAdvertisement(request, id) {
  const response = await request.get('/api/v1/advertisement', { params: { id } });
  if (response.status() === 404) {
    return null;
  }

  expect(response.ok(), `Получение объявления ${id} вернуло статус ${response.status()}`).toBeTruthy();
  return response.json();
}

export async function deleteOwnAdvertisement(request, { user, token }, id) {
  const advertisement = await getAdvertisement(request, id);
  if (!advertisement || advertisement.user_id !== user.id) {
    return;
  }

  const response = await request.delete('/api/v1/advertisement', {
    headers: authHeader(token),
    params: { id },
  });

  expect([204, 404], `Удаление объявления ${id} вернуло статус ${response.status()}`).toContain(response.status());
}

export async function deleteOwnAdvertisements(request, auth, ids) {
  const results = await Promise.allSettled([...ids].map((id) => deleteOwnAdvertisement(request, auth, id)));
  const errors = results.filter((result) => result.status === 'rejected').map((result) => result.reason);

  if (errors.length > 0) {
    throw new AggregateError(errors, `Не удалось удалить ${errors.length} тестовых объявлений`);
  }
}
