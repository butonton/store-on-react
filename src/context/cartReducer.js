// Усі зміни кошика — в одному місці. Отримує старий кошик і дію, повертає НОВИЙ кошик.
export function cartReducer(cart, action) {
  switch (action.type) {
    case 'added': {
      const exists = cart.find((item) => item.id === action.product.id);
      if (exists) {
        return cart.map((item) =>
          item.id === action.product.id ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }
      return [...cart, { ...action.product, quantity: 1 }];
    }
    case 'changed':
      return cart
        .map((item) => (item.id === action.id ? { ...item, quantity: item.quantity + action.delta } : item))
        .filter((item) => item.quantity > 0);
    case 'removed':
      return cart.filter((item) => item.id !== action.id);
    case 'cleared':
      return [];
    default:
      throw new Error(`Невідома дія: ${action.type}`);
  }
}
