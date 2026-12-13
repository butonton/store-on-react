import { useReducer, useEffect } from 'react';
import { CartContext } from './CartContext.js';
import { cartReducer } from './cartReducer.js';

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem('cart')) ?? [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, [], loadCart);

  // кошик переживає перезавантаження сторінки
  useEffect(() => {
    try {
      localStorage.setItem('cart', JSON.stringify(cart));
    } catch {
      // приватний режим браузера — просто не зберігаємо
    }
  }, [cart]);

  const value = {
    cart,
    count: cart.reduce((sum, item) => sum + item.quantity, 0),
    total: cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    addToCart: (product) => dispatch({ type: 'added', product }),
    changeQty: (id, delta) => dispatch({ type: 'changed', id, delta }),
    removeFromCart: (id) => dispatch({ type: 'removed', id }),
    clearCart: () => dispatch({ type: 'cleared' }),
  };

  return <CartContext value={value}>{children}</CartContext>;
}
