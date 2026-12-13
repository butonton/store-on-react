import { useSearchParams, Link } from "react-router";
import useFetch from '../hooks/useFetch';

function SearchPage() {
    const [searchParams] = useSearchParams()
    const query =searchParams.get('q')

    const {data, isLoading, error} = useFetch(`https://dummyjson.com/products/search?q=${encodeURIComponent(query ?? '')}`)
    const products = data?.products

    if (isLoading) return <p>Завантаження...</p>;
    if (error) return <p>Помилка: {error}</p>;

    return (
        <>
        <h2>Результати пошуку: {query}</h2>
        <div className="grid">
            

            {products?.length > 0 ? (
                products.map(product => (

                    <article key={product.id} className="product-card">
                        <Link to={`/product/${product.id}`}>
                            <img src={product.thumbnail} alt={product.title} />
                            <h3>{product.title}</h3>
                        </Link>

                        <p>${product.price}</p>
                    </article>
                    
                ))
            ) : (
                <p>Нічого не знайдено.</p>
            )}
        </div>
        </>
    )
}

export default SearchPage