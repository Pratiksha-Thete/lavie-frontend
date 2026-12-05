
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import { useCart } from "../context/CartContext";
import "./Checkout.css";

function Checkout() {
  const navigate = useNavigate();

  const { cartItems, cartTotal, clearCart } = useCart();
  const customer = JSON.parse(
    localStorage.getItem("customerUser") || "null"
  );

  const [form, setForm] = useState({
    name: customer?.name || "",
    email: customer?.email || "",
    phone: customer?.phone || "",
    shippingAddress: ""
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();

    if (!localStorage.getItem("customerToken")) {
      navigate("/login");
      return;
    }

    if (cartItems.length === 0) {
      setError("Your cart is empty.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const orderData = {
        items: cartItems.map((item) => ({
          productId: item._id,
          quantity: item.quantity
        })),
        shippingAddress: form.shippingAddress
      };

      const response = await API.post("/orders", orderData);

clearCart();

navigate("/order-success", {
  state: { order: response.data.order }
});

    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Unable to place your order. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  if (!customer) {
    return (
      <div className="checkout-container">
        <h2>Please login to continue.</h2>
        <button onClick={() => navigate("/login")}>
          LOGIN
        </button>
      </div>
    );
  }

  return (
    <div className="checkout-container">
      <h1>Checkout</h1>

      <form onSubmit={handlePlaceOrder}>
        <div className="checkout-content">

          <div className="checkout-form">
            <h2>Delivery Information</h2>

            <label>Full Name</label>
            <input
              type="text"
              name="name"
              value={form.name}
              readOnly
            />

            <label>Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              readOnly
            />

            <label>Phone Number</label>
            <input
              type="text"
              name="phone"
              value={form.phone}
              readOnly
            />

            <label>Delivery Address</label>
            <textarea
              name="shippingAddress"
              value={form.shippingAddress}
              onChange={handleChange}
              placeholder="Enter your complete delivery address"
              required
              rows="4"
            />

            <h3>Payment Method</h3>
            <p>Cash on Delivery</p>
          </div>

          <div className="checkout-summary">
            <h2>Order Summary</h2>

            {cartItems.map((item) => (
              <div className="checkout-item" key={item._id}>
                <span>
                  {item.name} × {item.quantity}
                </span>

                <span>
                  ₹{item.price * item.quantity}
                </span>
              </div>
            ))}

            <hr />

            <div className="checkout-total">
              <strong>Total Amount</strong>
              <strong>₹{cartTotal}</strong>
            </div>

            {error && (
              <p className="checkout-error">{error}</p>
            )}

            <button type="submit" disabled={loading}>
              {loading ? "PLACING ORDER..." : "PLACE ORDER"}
            </button>
          </div>

        </div>
      </form>
    </div>
  );
}

export default Checkout;
