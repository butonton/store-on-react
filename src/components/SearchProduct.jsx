import { useState } from "react";

function Search({ products }) {
    const [search, setSerch] = useState("")

    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(search.toLowerCase())
    )

    return (
        <div>
            <input type="text"
            placeholder="search the product..." 
            value={search}
            onChange={(e) => setSerch(e.target.value)}/>

            <div>
                {filteredProducts.map(product => (
                    <p key={product.id}>{product.name}</p>
                ))}
            </div>

        </div>
    )
}

export default Search()