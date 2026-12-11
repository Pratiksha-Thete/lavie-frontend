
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
  Minus,
  Menu
} from "lucide-react";

import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import API from "../services/api";
import lavielogo from "../assets/lavielogo.png";
import Login from "../pages/Login";

function Navbar() {
  const navigate = useNavigate();

  const {
    cartCount,
    cartItems,
    removeFromCart,
    updateQuantity,
    wishlistCount,
    wishlistItems,
    toggleWishlist,
    addToCart
  } = useCart();

  const [customer, setCustomer] = useState(null);

  const [loginOpen, setLoginOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // SEARCH STATES
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchProducts, setSearchProducts] = useState([]);
  const [searchLoading, setSearchLoading] = useState(false);

  // UPDATE CUSTOMER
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
 
useEffect(() => {
  // Check whether customer is already logged in
  if (localStorage.getItem("customerToken")) {
    return;
  }

  // Open popup after 5 seconds only if not logged in
  const timer = setTimeout(() => {
    if (!localStorage.getItem("customerToken")) {
      setLoginOpen(true);
    }
  }, 5000);

  // Close popup if customer logs in
  const handleAuthChange = () => {
    if (localStorage.getItem("customerToken")) {
      setLoginOpen(false);
      clearTimeout(timer);
    }
  };

  window.addEventListener(
    "customerAuthChanged",
    handleAuthChange
  );

  return () => {
    clearTimeout(timer);
    window.removeEventListener(
      "customerAuthChanged",
      handleAuthChange
    );
  };
}, []);


  // LOGOUT
  const handleLogout = () => {
    localStorage.removeItem("customerToken");
    localStorage.removeItem("customerUser");

    setCustomer(null);
    setMobileMenuOpen(false);

    window.dispatchEvent(new Event("customerAuthChanged"));

    navigate("/");
  };

  // REMOVE WISHLIST PRODUCT
  const handleRemoveWishlist = (product) => {
    toggleWishlist(product);
  };

  // CLOSE MOBILE MENU
  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  // CART TOTAL
  const totalAmount = cartItems.reduce(
    (total, product) =>
      total + product.price * product.quantity,
    0
  );

  // SAVED AMOUNT
  const savedAmount = cartItems.reduce(
    (total, product) =>
      total +
      Math.max(
        0,
        (product.originalPrice || product.price) - product.price
      ) *
        product.quantity,
    0
  );

  // OPEN SEARCH AND FETCH PRODUCTS
  const handleSearchOpen = async () => {
    setSearchOpen(true);

    if (searchProducts.length > 0) return;

    try {
      setSearchLoading(true);

      const response = await API.get("/products");

      const allProducts = Array.isArray(response.data)
        ? response.data
        : response.data.products || [];

      setSearchProducts(allProducts);
    } catch (error) {
      console.error("Error loading search products:", error);
    } finally {
      setSearchLoading(false);
    }
  };

  // FILTER SEARCH RESULTS
  const filteredSearchProducts = searchProducts.filter((product) => {
    const query = searchQuery.toLowerCase().trim();

    if (!query) return false;

    return (
      product.name?.toLowerCase().includes(query) ||
      product.category?.toLowerCase().includes(query)
    );
  });

  // CLOSE SEARCH
  const closeSearch = () => {
    setSearchOpen(false);
    setSearchQuery("");
  };

  return (
    <>
      {/* ANNOUNCEMENT */}
      <div className="announcement">
        FREE SHIPPING ON ORDERS ABOVE ₹999
      </div>

      {/* NAVBAR */}
      <header className="navbar">
        <div className="navbar-top">

          {/* MOBILE MENU BUTTON */}
          <button
            className="mobile-menu-btn"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open navigation menu"
          >
            <Menu />
          </button>

          {/* LOGO */}
          <Link to="/" className="logo">
            <img src={lavielogo} alt="Lavie" />
          </Link>

          {/* DESKTOP NAVIGATION */}
          <nav className="nav-links">
            <Link to="/">HOME</Link>
            <Link to="/new-arrivals">NEW ARRIVALS</Link>
            <Link to="/best-sellers">BEST SELLERS</Link>
            <Link to="/handbags">HANDBAGS</Link>
            <Link to="/wallets">WALLETS</Link>
            <Link to="/products">SALE</Link>
          </nav>

          {/* RIGHT SIDE ICONS */}
          <div className="nav-icons nav-right-icons">

            {/* SEARCH */}
            <button
              className="desktop-search-btn"
              aria-label="Search products"
              type="button"
              onClick={handleSearchOpen}
            >
              <Search />
            </button>

            {/* ACCOUNT */}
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
              <button
                type="button"
                aria-label="Account"
                onClick={() => setLoginOpen(true)}
              >
                <UserRound />
              </button>
            )}

            {/* WISHLIST */}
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

            {/* CART */}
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
      </header>

      {/* LOGIN POPUP */}
      {loginOpen && (
        <div
          className="login-popup-overlay"
          onClick={() => setLoginOpen(false)}
        >
          <div
            className="login-popup"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="login-popup-close"
              onClick={() => setLoginOpen(false)}
              aria-label="Close login"
            >
              <X size={22} />
            </button>

            <Login
              isModal={true}
              onClose={() => setLoginOpen(false)}
            />
          </div>
        </div>
      )}

      {/* SEARCH OVERLAY */}
      {searchOpen && (
        <div
          className="search-overlay"
          onClick={closeSearch}
        >
          <div
            className="search-panel"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="search-panel-header">
              <h2>SEARCH PRODUCTS</h2>

              <button
                type="button"
                onClick={closeSearch}
                aria-label="Close search"
              >
                <X size={23} />
              </button>
            </div>

            {/* SEARCH INPUT */}
            <div className="search-input-wrapper">
              <Search size={20} />

              <input
                type="text"
                placeholder="Search handbags, wallets, sling bags..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                autoFocus
              />

              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                >
                  <X size={17} />
                </button>
              )}
            </div>

            {/* SEARCH RESULTS */}
            <div className="search-results">

              {searchLoading ? (
                <p className="search-message">
                  Loading products...
                </p>
              ) : searchQuery.trim() === "" ? (
                <p className="search-message">
                  Search for your favourite bags and accessories.
                </p>
              ) : filteredSearchProducts.length > 0 ? (
                filteredSearchProducts.slice(0, 8).map((product) => (
                  <Link
                    to={`/product/${product._id}`}
                    className="search-result-item"
                    key={product._id}
                    onClick={closeSearch}
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                    />

                    <div>
                      <h3>{product.name}</h3>
                      <p>{product.category}</p>
                      <strong>₹{product.price}</strong>
                    </div>
                  </Link>
                ))
              ) : (
                <p className="search-message">
                  No products found. Try another search.
                </p>
              )}

            </div>
          </div>
        </div>
      )}

      {/* MOBILE SIDEBAR */}
      {mobileMenuOpen && (
        <div
          className="mobile-menu-overlay"
          onClick={closeMobileMenu}
        >
          <aside
            className="mobile-menu-sidebar"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mobile-menu-header">
              <Link to="/" onClick={closeMobileMenu}>
                <img src={lavielogo} alt="Lavie" />
              </Link>

              <button
                onClick={closeMobileMenu}
                aria-label="Close menu"
              >
                <X size={23} />
              </button>
            </div>

            <nav className="mobile-menu-links">
              <Link to="/" onClick={closeMobileMenu}>
                HOME
              </Link>

              <Link
                to="/new-arrivals"
                onClick={closeMobileMenu}
              >
                NEW ARRIVALS
              </Link>
               <Link
  to="/best-sellers"
  onClick={closeMobileMenu}
>
  BEST SELLERS
</Link>
              <Link
                to="/handbags"
                onClick={closeMobileMenu}
              >
                HANDBAGS
              </Link>

              <Link
                to="/wallets"
                onClick={closeMobileMenu}
              >
                WALLETS
              </Link>

              <Link
                to="/products"
                onClick={closeMobileMenu}
              >
                SALE
              </Link>
            </nav>

            <div className="mobile-menu-account">
              {customer ? (
                <>
                  <Link
                    to="/account"
                    onClick={closeMobileMenu}
                  >
                    <UserRound size={18} />
                    MY ACCOUNT
                  </Link>

                  <button onClick={handleLogout}>
                    <LogOut size={18} />
                    LOGOUT
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    closeMobileMenu();
                    setLoginOpen(true);
                  }}
                >
                  <UserRound size={18} />
                  LOGIN / REGISTER
                </button>
              )}
            </div>
          </aside>
        </div>
      )}

      {/* WISHLIST POPUP */}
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
                          onClick={() =>
                            handleRemoveWishlist(product)
                          }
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

      {/* CART DRAWER */}
      {cartOpen && (
        <div
          className="cart-overlay"
          onClick={() => setCartOpen(false)}
        >
          <div
            className="cart-drawer"
            onClick={(e) => e.stopPropagation()}
          >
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

            {cartItems && cartItems.length > 0 ? (
              <>
                <div className="cart-items">
                  {cartItems.map((product) => (
                    <div
                      className="cart-item"
                      key={product._id}
                    >
                      <Link
                        to={`/product/${product._id}`}
                        onClick={() => setCartOpen(false)}
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                        />
                      </Link>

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
              <div className="cart-empty">
                <ShoppingBag size={42} strokeWidth={1.2} />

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
