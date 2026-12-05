
import { Link } from "react-router-dom";
import { Heart, ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "../context/CartContext";
import "./Wishlist.css";

function Wishlist() {
  const {
    wishlistItems,
    removeFromWishlist,
    addToCart
  } = useCart();

  return (
    <section className="wishlist-page">
      <div className="wishlist-heading">
        <p>YOUR FAVOURITES</p>
        <h1>My Wishlist</h1>
        <span>Your favourite styles, all in one place.</span>
      </div>

      {wishlistItems.length === 0 ? (
        <div className="empty-wishlist">
          <Heart size={45} strokeWidth={1.3} />
          <h2>Your wishlist is empty</h2>
          <p>Save the bags you love and find them here later.</p>

          <Link to="/products" className="wishlist-shop-btn">
            EXPLORE PRODUCTS
          </Link>
        </div>
      ) : (
        <div className="wishlist-grid">
          {wishlistItems.map((product) => (
            <div className="wishlist-card" key={product._id}>
              <div className="wishlist-image">
                <Link to={`/product/${product._id}`}>
                  <img src={product.image} alt={product.name} />
                </Link>

                <button
                  className="wishlist-remove"
                  onClick={() => removeFromWishlist(product._id)}
                  title="Remove from wishlist"
                  aria-label="Remove from wishlist"
                >
                  <Trash2 size={19} />
                </button>
              </div>

              <div className="wishlist-info">
                <h3>{product.name}</h3>

                <div className="wishlist-price">
                  <strong>₹{product.price}</strong>

                  {product.originalPrice > product.price && (
                    <del>₹{product.originalPrice}</del>
                  )}
                </div>

                <button
                  className="wishlist-add-btn"
                  onClick={() => addToCart(product)}
                >
                  <ShoppingBag size={16} />
                  ADD TO BAG
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default Wishlist;
