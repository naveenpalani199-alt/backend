import { useState, useEffect } from "react";

const Task5 = () => {
  const [products, setProducts] = useState([]);
  const [filterPrice, setFilterPrice] = useState(false);

  useEffect(() => {
    fetch("https://dummyjson.com/products?limit=15")
      .then((res) => res.json())
      .then((data) => setProducts(data.products))
      .catch((err) => console.log(err));
  }, []);

  const filteredProducts = filterPrice
    ? products.filter((product) => product.price > 100)
    : products;

  const totalPrice = filteredProducts.reduce(
    (total, product) => total + product.price,
    0
  );

  return (
    <div>
      <h1>Price Filter and Total Calculation</h1>

      <button onClick={() => setFilterPrice(true)}>
        Above $100
      </button>

      <button onClick={() => setFilterPrice(false)}>
        Show All
      </button>

      <h2>Total Price: ${totalPrice.toFixed(2)}</h2>

      {filteredProducts.map((product) => (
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

export default Task5;