import { Link, Navigate, useLocation } from 'react-router';

function ThanksPage() {
  const { state } = useLocation(); // дані, передані через navigate(…, { state })

  // відкрили /thanks напряму, без замовлення → на головну
  if (!state) return <Navigate to="/" replace />;

  return (
    <div className="thanks">
      <h1>🎉 Дякуємо, {state.name}!</h1>
      <p>Замовлення №{state.orderId} прийнято.</p>
      <Link to="/">← До каталогу</Link>
    </div>
  );
}

export default ThanksPage;
