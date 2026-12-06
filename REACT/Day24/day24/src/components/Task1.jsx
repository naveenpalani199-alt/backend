import { useState, useMemo } from "react";

const products = [
  { id: 1, name: "Laptop", category: "Electronics", price: 50000 },
  { id: 2, name: "Mobile", category: "Electronics", price: 20000 },
  { id: 3, name: "Shirt", category: "Clothing", price: 1000 },
  { id: 4, name: "Jeans", category: "Clothing", price: 1500 },
  { id: 5, name: "Chair", category: "Furniture", price: 3000 },
  { id: 6, name: "Table", category: "Furniture", price: 5000 },
  { id: 7, name: "Headphone", category: "Electronics", price: 2000 },
  { id: 8, name: "T-Shirt", category: "Clothing", price: 800 },
  { id: 9, name: "Sofa", category: "Furniture", price: 15000 },
  { id: 10, name: "Keyboard", category: "Electronics", price: 1200 },
];

const Task1 = () => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("");
  const [theme, setTheme] = useState(false);


  const filteredProducts = useMemo(() => {
    console.log("Filtering Products");

    const result = products.filter((product) => {
      const matchSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());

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
  }, [search, category, sort]);


  const totalPrice = useMemo(() => {
    console.log("Calculating Total Price");

    return filteredProducts.reduce(
      (total, product) => total + product.price,
      0
    );
  }, [filteredProducts]);

  return (
    <div
      style={{
        backgroundColor: theme ? "black" : "white",
        color: theme ? "white" : "black",
        colorScheme: theme ? "dark" : "light",
        padding: "20px",
      }}
    >
      <h1>Product Management</h1>

      <button onClick={() => setTheme((prev) => !prev)}>
        {theme ? "Light Mode" : "Dark Mode"}
      </button>

      <br /><br />

      <input
        type="text"
        placeholder="Search Product"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="All">All Categories</option>
        <option value="Electronics">Electronics</option>
        <option value="Clothing">Clothing</option>
        <option value="Furniture">Furniture</option>
      </select>

      <select
        value={sort}
        onChange={(e) => setSort(e.target.value)}
      >
        <option value="">Sort by Price</option>
        <option value="low">Low to High</option>
        <option value="high">High to Low</option>
      </select>

      <h3>Total Products: {filteredProducts.length}</h3>
      <h3>Total Price: ₹{totalPrice}</h3>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Product Name</th>
            <th>Category</th>
            <th>Price</th>
          </tr>
        </thead>

        <tbody>
          {filteredProducts.map((product) => (
            <tr key={product.id}>
              <td>{product.id}</td>
              <td>{product.name}</td>
              <td>{product.category}</td>
              <td>₹{product.price}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {filteredProducts.length === 0 && (
        <p>No Products Found</p>
      )}
    </div>
  );
};

export default Task1;
