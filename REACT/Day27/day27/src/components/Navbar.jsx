import { useContext } from "react";
import { Link, useLocation } from "react-router-dom";
import { CartContext } from "./CartContext.js";

const Navbar = () => {
  const { cartCount } = useContext(CartContext);

  const { state } = useLocation();

  return (
    <div>
      <h1>Shopping Cart</h1>

      <Link to="/">Home</Link>

      {" | "}

      <Link to="/cart">
        Cart ({cartCount})
      </Link>

      {state?.orderPlaced && <p role="status">Demo order placed successfully!</p>}
      <hr />
    </div>
  );
};

export default Navbar;