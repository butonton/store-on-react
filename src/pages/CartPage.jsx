import { Link } from 'react-router';
import { useCart } from '../context/CartContext.js';

function CartPage() {
  const { cart, total, changeQty, removeFromCart } = useCart();

  if (cart.length === 0) {
    return (
      <div className="empty">
        <h1>🛒 Кошик порожній</h1>
        <Link to="/">← До каталогу</Link>
      </div>
    );
  }

  return (
    <>
      <h1>🛒 Кошик</h1>
      <ul className="cart-list">
        {cart.map((item) => (
          <li key={item.id}>
            <Link to={`/product/${item.id}`}>{item.title}</Link>
            <span className="qty">
              <button onClick={() => changeQty(item.id, -1)}>−</button>
              {item.quantity}
              <button onClick={() => changeQty(item.id, 1)}>+</button>
            </span>
            <span>${(item.price * item.quantity).toFixed(2)}</span>
            <button className="remove" onClick={() => removeFromCart(item.id)}>✕</button>
          </li>
        ))}
      </ul>
      <p className="total">Разом: ${total.toFixed(2)}</p>
      <Link to="/checkout" className="button">Оформити замовлення →</Link>
    </>
  );
}

export default CartPage;
