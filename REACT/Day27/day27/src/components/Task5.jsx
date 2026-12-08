import {
  useState,
  useEffect,
  lazy,
  Suspense
} from "react";

import {
  MemoryRouter,
  Routes,
  Route
} from "react-router-dom";

import { CartProvider } from "./CartProvider.jsx";
import Navbar from "./Navbar";
import Products from "./Products";
import Cart from "./Cart";

const Checkout = lazy(() => import("./Checkout.jsx"));

const Task5 = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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

  return (
    <MemoryRouter>
      <CartProvider>
        <Navbar />

        <Routes>
          <Route
            path="/"
            element={
              <Products
                products={products}
                loading={loading}
                error={error}
              />
            }
          />

          <Route
            path="/cart"
            element={<Cart />}
          />

          <Route
            path="/checkout"
            element={
              <Suspense fallback={<h2>Loading checkout...</h2>}>
                <Checkout />
              </Suspense>
            }
          />
        </Routes>
      </CartProvider>
    </MemoryRouter>
  );
};

export default Task5;