import { useState, useContext } from "react";
import { CartContext } from "./CartContext.js";

const Products = ({ products, loading, error }) => {
  const [search, setSearch] = useState("");

  const { addToCart } = useContext(CartContext);

  const filteredProducts = products.filter((e) =>
    e.title.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return <h2>Loading products...</h2>;
  }

  if (error) {
    return <h2>{error}</h2>;
  }

  return (
    <div>
      <h2>Products</h2>

      <input
        type="text"
        placeholder="Search products"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <h3>Total Products: {filteredProducts.length}</h3>

      {filteredProducts.length === 0 && (
        <h3>No products found</h3>
      )}

      {filteredProducts.map((e) => (
        <div key={e.id}>
          <img
            src={e.thumbnail}
            alt={e.title}
            width="100"
          />

          <h3>{e.title}</h3>

          <p>Price: ${e.price}</p>

          <button onClick={() => addToCart(e)}>
            Add to Cart
          </button>

          <hr />
        </div>
      ))}
    </div>
  );
};

export default Products;