import { useParams, Link } from "react-router"
import useFetch from "../hooks/useFetch"
import AddToCartButton from '../components/AddToCartButton.jsx';

function CategoryPage() {
    const { slug } = useParams()

    const {data, isLoading, error} = useFetch(`https://dummyjson.com/products/category/${slug}`)

    if (isLoading) return <p>Loading...</p>
    if (error) return <p>Loading error: {error}</p>

    const products = data?.products
    console.log(products)
    

    return (
        <>
        <h2>category page: {slug}</h2>
        <div className="grid">
            

            {products?.map((product) => (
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
    )
}

export default CategoryPage