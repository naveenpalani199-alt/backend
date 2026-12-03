import { useState, useEffect } from "react";

const Task2 = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("https://dummyjson.com/products?limit=10")
      .then((res) => res.json())
      .then((data) => setProducts(data.products))
      .catch((err) => console.log(err));
  }, []);

  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h1>Search Products</h1>

      <input
        type="text"
        placeholder="Search Products"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {filteredProducts.length === 0 ? (
        <h3>No Products Found</h3>
      ) : (
        filteredProducts.map((product) => (
          <div key={product.id}>
            <h3>{product.title}</h3>

            <img
              src={product.thumbnail}
              alt={product.title}
              width="150"
            />

            <p>Price: ${product.price}</p>
          </div>
        ))
      )}
    </div>
  );
};

export default Task2;