import { Link } from 'react-router';
import useFetch from '../hooks/useFetch.js';
import AddToCartButton from '../components/AddToCartButton.jsx';

const PRODUCTS_URL = 'https://dummyjson.com/products?limit=12&select=title,price,thumbnail,rating';

function HomePage() {
  const { data, isLoading, error } = useFetch(PRODUCTS_URL);

  if (isLoading) return <p>⏳ Завантаження товарів…</p>;
  if (error) return <p className="error">😕 {error}</p>;

  return (
    <>
      <h1>Каталог</h1>
      <div className="grid">
        {data.products.map((product) => (
          <article className="product-card" key={product.id}>
            <Link to={`/product/${product.id}`}>
              <img src={product.thumbnail} alt={product.title} />
              <h3>{product.title}</h3>
            </Link>
            <p className="price">${product.price} · ⭐ {product.rating}</p>
            <AddToCartButton product={product} />
          </article>
        ))}
      </div>
    </>
  );
}

export default HomePage;
