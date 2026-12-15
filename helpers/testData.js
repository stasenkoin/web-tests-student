export function uniqueSuffix() {
  return `${Date.now()}${Math.floor(Math.random() * 1000)}`;
}

export function buildAdvertisement(overrides = {}) {
  const suffix = uniqueSuffix();

  return {
    title: `Лаба ${suffix}`,
    description: `Описание тестового объявления ${suffix}`,
    price: 1500,
    quantity: 3,
    ...overrides,
  };
}

export function formatPrice(price) {
  return `${new Intl.NumberFormat('ru-RU').format(price)} ₽`;
}
