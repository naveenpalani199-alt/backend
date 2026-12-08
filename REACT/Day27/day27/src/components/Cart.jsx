import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "./CartContext.js";

const Cart = () => {
  const navigate = useNavigate();

  const {
    cart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    total
  } = useContext(CartContext);

  return (
    <div>
      <h2>My Cart</h2>

      {cart.length === 0 ? (
        <div>
          <h3>Your cart is empty</h3>

          <button onClick={() => navigate("/")}>
            Continue Shopping
          </button>
        </div>
      ) : (
        <div>
          {cart.map((e) => (
            <div key={e.id}>
              <img
                src={e.thumbnail}
                alt={e.title}
                width="100"
              />

              <h3>{e.title}</h3>

              <p>Price: ${e.price}</p>

              <button
                onClick={() => decreaseQuantity(e.id)}
                disabled={e.quantity === 1}
              >
                -
              </button>

              <span> {e.quantity} </span>

              <button
                onClick={() => increaseQuantity(e.id)}
              >
                +
              </button>

              <p>
                Subtotal: ${(e.price * e.quantity).toFixed(2)}
              </p>

              <button onClick={() => removeFromCart(e.id)}>
                Remove
              </button>

              <hr />
            </div>
          ))}

          <h2>Total: ${total.toFixed(2)}</h2>

          <button onClick={() => navigate("/checkout")}>
            Checkout
          </button>
        </div>
      )}
    </div>
  );
};

export default Cart;