
import { useState, useEffect } from "react";
import "./Navbar.css";

import {
  Search,
  UserRound,
  Heart,
  ShoppingBag,
  LogOut
} from "lucide-react";

import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Navbar() {
  const navigate = useNavigate();

  const { cartCount, wishlistCount } = useCart();

  const [customer, setCustomer] = useState(null);

  useEffect(() => {
    const updateCustomer = () => {
      const user = localStorage.getItem("customerUser");
      setCustomer(user ? JSON.parse(user) : null);
    };

    updateCustomer();

    window.addEventListener("customerAuthChanged", updateCustomer);

    return () => {
      window.removeEventListener("customerAuthChanged", updateCustomer);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("customerToken");
    localStorage.removeItem("customerUser");

    setCustomer(null);
    navigate("/");
  };

  return (
    <>
      <div className="announcement">
        FREE SHIPPING ON ORDERS ABOVE ₹999
      </div>

      <header className="navbar">
        <div className="navbar-top">
          <div className="nav-icons">
            <button aria-label="Search">
              <Search />
            </button>
          </div>

          <Link to="/" className="logo">
            LAVIE
          </Link>

          <div className="nav-icons">
            {customer ? (
              <>
                <Link to="/account" aria-label="My Account">
                  <UserRound />
                </Link>

                <button
                  onClick={handleLogout}
                  aria-label="Logout"
                  title="Logout"
                >
                  <LogOut />
                </button>
              </>
            ) : (
              <Link to="/login" aria-label="Account">
                <UserRound />
              </Link>
            )}

            {/* Wishlist Icon */}
            <Link to="/wishlist" className="nav-badge-link" aria-label="Wishlist">
              <Heart />

              {wishlistCount > 0 && (
                <span className="nav-badge">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* Shopping Bag Icon */}
            <Link to="/cart" className="nav-badge-link" aria-label="Shopping Bag">
              <ShoppingBag />

              {cartCount > 0 && (
                <span className="nav-badge">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>

        <nav className="nav-links">
          <Link to="/">HOME</Link>
          <Link to="/new-arrivals">NEW ARRIVALS</Link>
          <Link to="/products">HANDBAGS</Link>
          <Link to="/products">WALLETS</Link>
          <Link to="/products">SALE</Link>
        </nav>
      </header>
    </>
  );
}

export default Navbar;
