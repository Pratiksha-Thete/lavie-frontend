
import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import "./Account.css";

function Account() {
  const navigate = useNavigate();
  const [customer, setCustomer] = useState(null);

  useEffect(() => {
    const user = localStorage.getItem("customerUser");

    if (!user) {
      navigate("/login");
      return;
    }

    setCustomer(JSON.parse(user));
  }, [navigate]);

  if (!customer) {
    return null;
  }

  return (
    <div className="account-container">
      <div className="account-card">

        <h1>My Account</h1>
        <p className="account-subtitle">
          Welcome to your Lavie account!
        </p>

        <div className="account-details">
          <div>
            <span>Full Name</span>
            <h3>{customer.name}</h3>
          </div>

          <div>
            <span>Email Address</span>
            <h3>{customer.email}</h3>
          </div>

          <div>
            <span>Phone Number</span>
            <h3>{customer.phone}</h3>
          </div>
        </div>

        <Link to="/" className="account-home-btn">
          CONTINUE SHOPPING
        </Link>

      </div>
    </div>
  );
}

export default Account;
