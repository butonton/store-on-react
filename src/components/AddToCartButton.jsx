import { useCart } from '../context/CartContext.js';

function AddToCartButton({ product }) {
  const { cart, addToCart } = useCart();
  const inCart = cart.find((item) => item.id === product.id);

  return (
    <button onClick={() => addToCart(product)}>
      🛒 {inCart ? `У кошику: ${inCart.quantity}` : 'У кошик'}
    </button>
  );
}

export default AddToCartButton;
