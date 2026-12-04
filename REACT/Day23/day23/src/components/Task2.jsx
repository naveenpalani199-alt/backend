import { useState, useEffect, useMemo } from "react";

const Task2 = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("");
  const [theme, setTheme] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch API
  useEffect(() => {
    fetch("https://dummyjson.com/products")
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

  // Get unique categories
  const categories = useMemo(() => {
    return [...new Set(products.map((p) => p.category))];
  }, [products]);

  // Search, Filter and Sort
  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();

    const result = products.filter((product) => {
      const matchSearch = product.title
        .toLowerCase()
        .includes(query);

      const matchCategory =
        category === "All" ||
        product.category === category;

      return matchSearch && matchCategory;
    });

    if (sort === "low") {
      result.sort((a, b) => a.price - b.price);
    }

    if (sort === "high") {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [products, search, category, sort]);

  // Total Product Count
  const totalCount = filteredProducts.length;

  return (
    <div
      style={{
        backgroundColor: theme ? "black" : "white",
        color: theme ? "white" : "black",
        colorScheme: theme ? "dark" : "light",
        padding: "20px",
      }}
    >
      <h1 style={{ color: "inherit" }}>Product Management</h1>

      <button onClick={() => setTheme((prev) => !prev)}>
        {theme ? "Light Mode" : "Dark Mode"}
      </button>

      <br /><br />

      <input
        type="text"
        placeholder="Search Product"
        aria-label="Search Product"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select
        aria-label="Filter by category"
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
        aria-label="Sort by price"
        value={sort}
        onChange={(e) => setSort(e.target.value)}
      >
        <option value="">Sort by Price</option>
        <option value="low">Low to High</option>
        <option value="high">High to Low</option>
      </select>

      <h3>Total Products: {totalCount}</h3>

      {loading && <p>Loading Products...</p>}

      {error && <p>{error}</p>}

      {!loading && !error && totalCount === 0 && (
        <p>No Products Found</p>
      )}

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Product Title</th>
            <th>Category</th>
            <th>Price</th>
          </tr>
        </thead>

        <tbody>
          {filteredProducts.map((product) => (
            <tr key={product.id}>
              <td>{product.id}</td>
              <td>{product.title}</td>
              <td>{product.category}</td>
              <td>${product.price}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Task2;
