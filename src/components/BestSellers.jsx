
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import API from "../services/api";
import { useCart } from "../context/CartContext";
import "./BestSellers.css";

function BestSellers() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const { toggleWishlist, isWishlisted } = useCart();

  useEffect(() => {
    const fetchBestSellers = async () => {
      try {
        const response = await API.get("/products");

        const data = Array.isArray(response.data)
          ? response.data
          : response.data.products || [];

        const featuredProducts = data
          .filter((product) => product.isFeatured === true)
          .slice(0, 4);

        setProducts(featuredProducts);
      } catch (error) {
        console.log("Error fetching best sellers:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBestSellers();
  }, []);

  return (
    <section className="best-sellers">
      <div className="best-sellers-heading">
        <p>OUR FAVOURITES</p>
        <h2>Best Sellers</h2>
        <span>Discover the bags everyone loves.</span>
      </div>

      {loading ? (
        <p className="loading-text">Loading products...</p>
      ) : products.length === 0 ? (
        <p className="loading-text">
          No featured products available yet.
        </p>
      ) : (
        <>
          <div className="best-sellers-grid">
            {products.map((product) => {
              const wishlisted = isWishlisted(product._id);

              return (
                <div className="best-seller-card" key={product._id}>
                  <div className="best-seller-image">
                    <Link to={`/product/${product._id}`}>
                      <img src={product.image} alt={product.name} />
                    </Link>

                    <span className="best-seller-tag">
                      BESTSELLER
                    </span>

                    <button
                      className={`wishlist-heart ${wishlisted ? "active" : ""}`}
                      onClick={() => toggleWishlist(product)}
                      aria-label={
                        wishlisted
                          ? "Remove from wishlist"
                          : "Add to wishlist"
                      }
                      title={
                        wishlisted
                          ? "Remove from wishlist"
                          : "Add to wishlist"
                      }
                    >
                      <Heart
                        size={22}
                        fill={wishlisted ? "currentColor" : "none"}
                      />
                    </button>
                  </div>

                  <h3>{product.name}</h3>

                  <div className="best-seller-prices">
                    <strong>₹{product.price}</strong>

                    {product.originalPrice > product.price && (
                      <del>₹{product.originalPrice}</del>
                    )}
                  </div>

                  <Link
                    to={`/product/${product._id}`}
                    className="view-product"
                  >
                    VIEW PRODUCT
                  </Link>
                </div>
              );
            })}
          </div>

          <div className="view-all-container">
            <Link to="/best-sellers" className="view-all-btn">
              VIEW ALL BEST SELLERS
            </Link>
          </div>
        </>
      )}
    </section>
  );
}

export default BestSellers;
