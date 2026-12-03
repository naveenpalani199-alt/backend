import { useState, useEffect } from "react";

const Task3 = () => {
  const [products, setProducts] = useState([]);
  const [sortType, setSortType] = useState("");

  useEffect(() => {
    fetch("https://dummyjson.com/products?limit=10")
      .then((res) => res.json())
      .then((data) => setProducts(data.products))
      .catch((err) => console.log(err));
  }, []);

  const sortedProducts = [...products];

  if (sortType === "low") {
    sortedProducts.sort((a, b) => a.price - b.price);
  } else if (sortType === "high") {
    sortedProducts.sort((a, b) => b.price - a.price);
  }

  return (
    <div>
      <h1>Sort Products by Price</h1>

      <select
        value={sortType}
        onChange={(e) => setSortType(e.target.value)}
      >
        <option value="">Default</option>
        <option value="low">Low to High</option>
        <option value="high">High to Low</option>
      </select>

      {sortedProducts.map((product) => (
        <div key={product.id}>
          <h3>{product.title}</h3>

          <img
            src={product.thumbnail}
            alt={product.title}
            width="150"
          />

          <p>Price: ${product.price}</p>
        </div>
      ))}
    </div>
  );
};

export default Task3;