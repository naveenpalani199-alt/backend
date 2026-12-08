import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "./CartContext.js";

const Checkout = () => {
  const navigate = useNavigate();

  const {
    cartCount,
    total,
    clearCart
  } = useContext(CartContext);

  const handleSubmit = (e) => {
    e.preventDefault();

    clearCart();

    navigate("/", { replace: true, state: { orderPlaced: true } });
  };

  if (cartCount === 0) {
    return (
      <div>
        <h2>Your cart is empty</h2>
        <button onClick={() => navigate("/cart", { replace: true })}>
          Back to Cart
        </button>
      </div>
    );
  }

  return (
    <div>
      <h1>Checkout Page</h1>

      <h3>Total Items: {cartCount}</h3>

      <h3>Total Amount: ${total.toFixed(2)}</h3>

      <h2>Delivery Details</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter your name"
          required
        />

        <br /><br />

        <input
          type="email"
          placeholder="Enter your email"
          required
        />

        <br /><br />

        <textarea
          placeholder="Enter your address"
          required
        />

        <br /><br />

        <button type="submit">
          Place Order
        </button>
      </form>

      <br />

      <button onClick={() => navigate("/cart")}>
        Back to Cart
      </button>
    </div>
  );
};

export default Checkout;