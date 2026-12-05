
import { Link, useLocation, Navigate } from "react-router-dom";
import "./OrderSuccess.css";
function OrderSuccess() {
  const location = useLocation();
  const order = location.state?.order;

  if (!order) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="order-success">
      <div className="success-icon">✓</div>

      <h1>Thank You for Your Order!</h1>

      <p>Your order has been placed successfully.</p>

      <div className="success-order-details">
        <h2>Order Details</h2>

        <p>
          <strong>Order ID:</strong> {order._id}
        </p>

        <p>
          <strong>Customer:</strong> {order.customerName}
        </p>

        <p>
          <strong>Total Amount:</strong> ₹{order.totalAmount}
        </p>

        <p>
          <strong>Payment Method:</strong> {order.paymentMethod}
        </p>

        <p>
          <strong>Payment Status:</strong> {order.paymentStatus}
        </p>

        <p>
          <strong>Order Status:</strong> {order.orderStatus}
        </p>

        <p>
          <strong>Delivery Address:</strong> {order.shippingAddress}
        </p>
      </div>

      <Link to="/products" className="success-shopping-btn">
        CONTINUE SHOPPING
      </Link>
    </div>
  );
}

export default OrderSuccess;
