import { createContext, useContext } from 'react';

export const CartContext = createContext(null);

// власний хук: замість useContext(CartContext) у кожному компоненті
export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart працює лише всередині <CartProvider>');
  return context;
}
