import { test as base, expect } from './auth.fixture.js';
import {
  createAdvertisement,
  deleteOwnAdvertisements,
  isCreateAdvertisementRequest,
} from '../helpers/advertisements.js';
import { buildAdvertisement } from '../helpers/testData.js';

export const test = base.extend({
  createdAds: async ({ authedPage, apiAuth, request }, use) => {
    const ids = new Set();
    const createRequests = [];
    const pendingResponses = [];

    authedPage.on('request', (req) => {
      if (!isCreateAdvertisementRequest(req)) {
        return;
      }

      createRequests.push(req.url());
      pendingResponses.push(
        req.response().then(async (response) => {
          if (response && response.status() === 201) {
            const { id } = await response.json();
            ids.add(id);
          }
        }),
      );
    });

    await use({ ids, createRequests });

    await Promise.allSettled(pendingResponses);
    await deleteOwnAdvertisements(request, apiAuth, ids);
  },

  seedAds: async ({ apiAuth, request }, use) => {
    const ids = [];

    await use(async (count = 1) => {
      const ads = [];
      for (let i = 0; i < count; i += 1) {
        const ad = await createAdvertisement(request, apiAuth, buildAdvertisement());
        ids.push(ad.id);
        ads.push(ad);
      }
      return ads;
    });

    await deleteOwnAdvertisements(request, apiAuth, ids);
  },
});

export { expect };
