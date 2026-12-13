import { useParams, useNavigate } from 'react-router';
import useFetch from '../hooks/useFetch.js';
import AddToCartButton from '../components/AddToCartButton.jsx';
import NotFoundPage from './NotFoundPage.jsx';

function ProductPage() {
  const { id } = useParams(); // з адреси /product/:id — це завжди рядок!
  const navigate = useNavigate();
  const { data: product, isLoading, error } = useFetch(`https://dummyjson.com/products/${id}`);

  if (isLoading) return <p>⏳ Завантаження…</p>;
  if (error) return <NotFoundPage />; // API відповів 404 — такого товару немає

  return (
    <article className="product-page">
      <button className="back" onClick={() => navigate(-1)}>← Назад</button>
      <img src={product.thumbnail} alt={product.title} />
      <div>
        <h1>{product.title}</h1>
        <p className="category">{product.category}</p>
        <p>{product.description}</p>
        <p  className="price">${product.price} · ⭐ {product.rating}</p>
        <AddToCartButton product={product} />
      </div>
    </article>
  );
}

export default ProductPage;
