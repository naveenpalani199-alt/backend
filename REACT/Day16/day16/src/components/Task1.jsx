import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react';

const Task1 = () => {
   const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("https://dummyjson.com/products?limit=5")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch products");
        }
        return res.json();
      })
      .then((data) => setProducts(data.products))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <h1>Fetch Products</h1>

      {loading ? (
        Array.from({ length: 10 }).map((_, index) => (
          <div
            key={index}
            style={{
              width: "200px",
              height: "150px",
              backgroundColor: "lightgray",
              margin: "10px"
            }}
          />
        ))
      ) : error ? (
        <h2>{error}</h2>
      ) : products.length === 0 ? (
        <h2>No Products Found</h2>
      ) : (
        products.map((product) => (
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

export default Task1