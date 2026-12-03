import { useState, useEffect, useRef } from "react";

const Task2 = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("");

  const searchRef = useRef(null);

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch products");
        }
        return res.json();
      })
      .then((data) => {
        setProducts(data.products);
      })
      .catch((err) => {
        setError(err.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const categories = [
    ...new Set(products.map((product) => product.category))
  ];

  const filteredProducts = products.filter((product) => {
    const matchSearch = product.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchCategory =
      category === "All" || product.category === category;

    return matchSearch && matchCategory;
  });

  if (sort === "low") {
    filteredProducts.sort((a, b) => a.price - b.price);
  }

  if (sort === "high") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  const handleReset = () => {
    setSearch("");
    setCategory("All");
    setSort("");

    searchRef.current.focus();
  };

  return (
    <div>
      <h1>Product Search and Filter</h1>

      <input
        type="text"
        placeholder="Search Products"
        ref={searchRef}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="All">All Categories</option>

        {categories.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>

      <select
        value={sort}
        onChange={(e) => setSort(e.target.value)}
      >
        <option value="">Sort by Price</option>
        <option value="low">Low to High</option>
        <option value="high">High to Low</option>
      </select>

      <button onClick={handleReset}>Reset</button>

      <h2>Total Products: {filteredProducts.length}</h2>

      {loading ? (
        Array.from({ length: 5 }).map((_, index) => (
          <div key={index}>
            <div
              style={{
                width: "150px",
                height: "150px",
                backgroundColor: "lightgray"
              }}
            ></div>

            <p
              style={{
                width: "200px",
                height: "20px",
                backgroundColor: "lightgray"
              }}
            ></p>

            <hr />
          </div>
        ))
      ) : error ? (
        <p>{error}</p>
      ) : filteredProducts.length === 0 ? (
        <p>No Products Found</p>
      ) : (
        filteredProducts.map((product) => (
          <div key={product.id}>
            <img
              src={product.thumbnail}
              alt={product.title}
              width="150"
            />

            <h3>{product.title}</h3>
            <p>Category: {product.category}</p>
            <p>Price: ${product.price}</p>

            <hr />
          </div>
        ))
      )}
    </div>
  );
};

export default Task2;