
import { Link } from 'react-router';
import useFetch from '../hooks/useFetch';

function CategoriesPage() {
    // const [category, setCategory] = useState()

    const {data: categories, isLoading, error} = useFetch(`https://dummyjson.com/products/categories`)

    if (isLoading) return <p>Loading...</p>
    if (error) return <p>Loading error : {error}</p>

    return (
        <div className='grid'>
            {categories?.map(category => (
            <Link to={`/categories/${category.slug}`} key={category.slug} className='button'>
                {category.name}
            </Link>
        ))}
        </div>
    )
}

export default CategoriesPage