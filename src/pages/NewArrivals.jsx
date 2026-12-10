
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import API from "../services/api";
import { useCart } from "../context/CartContext";
import herobanner from "../assets/new_arrivalsHeroBanner.jpg";
import "./NewArrivals.css";

function NewArrivalsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const { toggleWishlist, isWishlisted } = useCart();

  useEffect(() => {
    const fetchNewArrivals = async () => {
      try {
        const response = await API.get("/products");

const allProducts = Array.isArray(response.data)
  ? response.data
  : response.data.products || [];

const newArrivalProducts = allProducts.filter(
  (product) => product.isNewArrival === true
);

const sortedProducts = newArrivalProducts.sort(
  (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
);

setProducts(sortedProducts);
      } catch (error) {
        console.error("Error fetching new arrivals:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchNewArrivals();
  }, []);

  return (
    <section className="new-arrivals-page">

      {/* NEW ARRIVALS HERO BANNER */}
      <div className="new-arrivals-hero">

        <div className="new-arrivals-hero-content">
          <p className="new-arrivals-hero-label">
            JUST DROPPED
          </p>

          <h1>New Arrivals</h1>

          <p className="new-arrivals-hero-description">
            Discover our new launches collection to discover
            the latest arrivals in handbags, totes, and versatile
            carryalls. Crafted with premium textures, multi-pocket
            organization, and modern silhouettes, each fresh design
            brings effortless polish to busy workdays and casual
            outings alike. Stay ahead of seasonal trends with our
            newest drops. Shop the latest new launches online today.
          </p>
        </div>

        <div className="new-arrivals-hero-image">
          <img
            src={herobanner}
            alt="Lavie New Arrivals Collection"
          />
        </div>

      </div>

      {/* PRODUCTS */}
      <div className="new-arrivals-products">

        <div className="new-arrivals-page-heading">
          <p>JUST DROPPED</p>
          <h2>Explore New Arrivals</h2>
          <span>Discover the latest styles from Lavie.</span>
        </div>

        {loading ? (
          <p className="new-arrivals-message">
            Loading products...
          </p>
        ) : products.length === 0 ? (
          <p className="new-arrivals-message">
            No new arrivals available yet.
          </p>
        ) : (
          <div className="new-arrivals-page-grid">
            {products.map((product) => {
              const wishlisted = isWishlisted(product._id);

              return (
                <div
                  className="new-arrival-page-card"
                  key={product._id}
                >
                  <div className="new-arrival-page-image">
                    <Link to={`/product/${product._id}`}>
                      <img
                        src={product.image}
                        alt={product.name}
                      />
                    </Link>

                    <span className="new-arrival-tag">
                      NEW
                    </span>

                    <button
                      className={`wishlist-heart ${
                        wishlisted ? "active" : ""
                      }`}
                      onClick={() => toggleWishlist(product)}
                      aria-label={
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

                  <div className="new-arrival-page-info">
                    <h3>{product.name}</h3>

                    <div className="new-arrival-page-price">
                      <strong>₹{product.price}</strong>

                      {product.originalPrice > product.price && (
                        <del>₹{product.originalPrice}</del>
                      )}
                    </div>

                    <Link
                      to={`/product/${product._id}`}
                      className="new-arrival-page-view"
                    >
                      VIEW PRODUCT
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>
    </section>
  );
}

export default NewArrivalsPage;
