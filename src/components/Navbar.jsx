
import { useState, useEffect } from "react";
import "./Navbar.css";

import {
  Search,
  UserRound,
  Heart,
  ShoppingBag,
  LogOut,
  X,
  Trash2,
  Plus,
  Minus
} from "lucide-react";

import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Navbar() {
  const navigate = useNavigate();

  const {
    cartCount,
    cartItems,
    cartTotal,
    removeFromCart,
    updateQuantity,
    wishlistCount,
    wishlistItems,
    toggleWishlist,
    addToCart
  } = useCart();

  const [customer, setCustomer] = useState(null);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);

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

  const handleRemoveWishlist = (product) => {
    toggleWishlist(product);
  };
const totalAmount = cartItems.reduce(
  (total, product) => total + product.price * product.quantity,
  0
);

const savedAmount = cartItems.reduce(
  (total, product) =>
    total +
    Math.max(0, (product.originalPrice || product.price) - product.price) *
      product.quantity,
  0
);
  return (
    <>
      {/* ANNOUNCEMENT */}
      <div className="announcement">
        FREE SHIPPING ON ORDERS ABOVE ₹999
      </div>

      {/* NAVBAR */}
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

            {/* WISHLIST ICON */}
            <button
              className="nav-badge-link"
              aria-label="Wishlist"
              onClick={() => setWishlistOpen(true)}
            >
              <Heart />

              {wishlistCount > 0 && (
                <span className="nav-badge">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* SHOPPING BAG ICON */}
            <button
              className="nav-badge-link"
              aria-label="Shopping Bag"
              onClick={() => setCartOpen(true)}
            >
              <ShoppingBag />

              {cartCount > 0 && (
                <span className="nav-badge">
                  {cartCount}
                </span>
              )}
            </button>

          </div>
        </div>

        {/* NAVIGATION LINKS */}
        <nav className="nav-links">
          <Link to="/">HOME</Link>
          <Link to="/new-arrivals">NEW ARRIVALS</Link>
          <Link to="/products">HANDBAGS</Link>
          <Link to="/products">WALLETS</Link>
          <Link to="/products">SALE</Link>
        </nav>
      </header>

      {/* ================= WISHLIST POPUP ================= */}

      {wishlistOpen && (
        <div
          className="wishlist-overlay"
          onClick={() => setWishlistOpen(false)}
        >
          <div
            className="wishlist-drawer"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="wishlist-header">
              <h2>MY WISHLIST ({wishlistCount})</h2>

              <button
                className="wishlist-close"
                onClick={() => setWishlistOpen(false)}
                aria-label="Close wishlist"
              >
                <X size={22} />
              </button>
            </div>

            {wishlistItems && wishlistItems.length > 0 ? (
              <>
                <div className="wishlist-items">

                  {wishlistItems.map((product) => (
                    <div
                      className="wishlist-item"
                      key={product._id}
                    >

                      <Link
                        to={`/product/${product._id}`}
                        onClick={() => setWishlistOpen(false)}
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                        />
                      </Link>

                      <div className="wishlist-item-info">

                        <Link
                          to={`/product/${product._id}`}
                          className="wishlist-product-name"
                          onClick={() => setWishlistOpen(false)}
                        >
                          {product.name}
                        </Link>

                        <p>₹{product.price}</p>

                        <button
                          type="button"
                          className="wishlist-add-cart"
                          onClick={() => addToCart(product)}
                        >
                          ADD TO CART
                        </button>

                        <button
                          type="button"
                          className="wishlist-remove"
                          onClick={() => handleRemoveWishlist(product)}
                        >
                          <Trash2 size={14} />
                          <span>Remove</span>
                        </button>

                      </div>
                    </div>
                  ))}

                </div>

                <button
                  className="wishlist-continue-btn"
                  onClick={() => setWishlistOpen(false)}
                >
                  CONTINUE SHOPPING
                </button>
              </>
            ) : (
              <div className="wishlist-empty">

                <Heart size={40} strokeWidth={1.2} />

                <h3>Your wishlist is empty</h3>

                <p>Save your favourite products here.</p>

                <button
                  onClick={() => {
                    setWishlistOpen(false);
                    navigate("/products");
                  }}
                >
                  EXPLORE PRODUCTS
                </button>

              </div>
            )}

          </div>
        </div>
      )}

      {/* ================= RIGHT SIDE CART DRAWER ================= */}

      {cartOpen && (
        <div
          className="cart-overlay"
          onClick={() => setCartOpen(false)}
        >
          <div
            className="cart-drawer"
            onClick={(e) => e.stopPropagation()}
          >

            {/* CART HEADER */}
            <div className="cart-header">

              <h2>MY CART ({cartCount})</h2>

              <button
                className="cart-close"
                onClick={() => setCartOpen(false)}
                aria-label="Close cart"
              >
                <X size={22} />
              </button>

            </div>

            {/* CART PRODUCTS */}
            {cartItems && cartItems.length > 0 ? (
              <>

                <div className="cart-items">

                  {cartItems.map((product) => (
                    <div
                      className="cart-item"
                      key={product._id}
                    >

                      {/* PRODUCT IMAGE */}
                      <Link
                        to={`/product/${product._id}`}
                        onClick={() => setCartOpen(false)}
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                        />
                      </Link>

                      {/* PRODUCT DETAILS */}
                      <div className="cart-item-info">

                        <Link
                          to={`/product/${product._id}`}
                          className="cart-product-name"
                          onClick={() => setCartOpen(false)}
                        >
                          {product.name}
                        </Link>

                        <p className="cart-product-price">
                          ₹{product.price}
                        </p>

                        {/* QUANTITY */}
                        <div className="cart-quantity">

                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(
                                product._id,
                                product.quantity - 1
                              )
                            }
                            disabled={product.quantity <= 1}
                            aria-label="Decrease quantity"
                          >
                            <Minus size={13} />
                          </button>

                          <span>{product.quantity}</span>

                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(
                                product._id,
                                product.quantity + 1
                              )
                            }
                            disabled={
                              product.quantity >= product.stock
                            }
                            aria-label="Increase quantity"
                          >
                            <Plus size={13} />
                          </button>

                        </div>

                        <button
                          type="button"
                          className="cart-remove"
                          onClick={() =>
                            removeFromCart(product._id)
                          }
                        >
                          <Trash2 size={14} />
                          Remove
                        </button>

                      </div>

                    </div>
                  ))}

                </div>

                
{/* CART FOOTER */}
<div className="cart-footer">

  <div className="cart-total">
  <span>TOTAL</span>
  <strong>₹{totalAmount}</strong>
</div>

  

  <p className="cart-shipping-note">
    Shipping and taxes calculated at checkout.
  </p>

  <button
    className="cart-checkout-btn"
    onClick={() => {
      setCartOpen(false);
      navigate("/checkout");
    }}
  >
    PLACE ORDER
  </button>

  {savedAmount > 0 && (
    <div className="cart-savings">
      🎉 You saved ₹{savedAmount} on this purchase!
    </div>
  )}

</div>


              </>
            ) : (

              /* EMPTY CART */
              <div className="cart-empty">

                <ShoppingBag
                  size={42}
                  strokeWidth={1.2}
                />

                <h3>Your cart is empty</h3>

                <p>
                  Discover our collection and find something you love.
                </p>

                <button
                  onClick={() => {
                    setCartOpen(false);
                    navigate("/products");
                  }}
                >
                  EXPLORE PRODUCTS
                </button>

              </div>

            )}

          </div>
        </div>
      )}

    </>
  );
}

export default Navbar;
