import { useActionState } from 'react';
import { Link, useNavigate } from 'react-router';
import { useCart } from '../context/CartContext.js';
import { placeOrder } from '../api.js';

function CheckoutPage() {
  const { cart, total, clearCart } = useCart();
  const navigate = useNavigate();

  async function checkout(prevState, formData) {
    const name = formData.get('name').trim();
    if (name.length < 2) return { name, error: "Вкажіть ім'я" };

    try {
      const order = await placeOrder(cart);
      // переходимо на іншу сторінку і передаємо дані через state
      navigate('/thanks', { state: { orderId: order.id, name } });
      clearCart();
      return { name };
    } catch (err) {
      return { name, error: err.message };
    }
  }

  const [state, formAction, isPending] = useActionState(checkout, { name: '' });

  if (cart.length === 0) return <p>Кошик порожній. <Link to="/">До каталогу</Link></p>;

  return (
    <form action={formAction} className="checkout">
      <h1>Оформлення</h1>
      <p>Товарів на ${total.toFixed(2)}</p>
      <input name="name" placeholder="Ваше ім'я" defaultValue={state.name} />
      {state.error && <p className="error">😕 {state.error}</p>}
      <button disabled={isPending}>{isPending ? '⏳ Оформлюємо…' : 'Підтвердити'}</button>
    </form>
  );
}

export default CheckoutPage;
