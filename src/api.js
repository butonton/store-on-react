const BASE = 'https://dummyjson.com';

async function request(path, options = {}) {
  const response = await fetch(`${BASE}${path}`, {
    ...options,
    headers: { 'Content-Type': 'application/json' },
  });
  if (!response.ok) throw new Error(`Помилка ${response.status}`);
  return response.json();
}

export function placeOrder(cart) {
  return request('/carts/add', {
    method: 'POST',
    body: JSON.stringify({
      userId: 1,
      products: cart.map((item) => ({ id: item.id, quantity: item.quantity })),
    }),
  });
}
