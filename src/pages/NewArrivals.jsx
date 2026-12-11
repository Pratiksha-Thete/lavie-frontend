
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
  const [readMore, setReadMore] = useState(false);

  const { toggleWishlist, isWishlisted } = useCart();

  const description =
    "Discover our new launches collection featuring the latest arrivals in handbags, totes and versatile carryalls. Crafted with premium textures, practical compartments and modern silhouettes, each fresh design brings effortless style to your everyday look. Explore the newest drops and find your perfect bag for work, casual outings and special occasions.";

  const shortDescription =
    description.length > 220
      ? `${description.slice(0, 220)}...`
      : description;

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
        <img
          src={herobanner}
          alt="Lavie New Arrivals Collection"
          className="new-arrivals-hero-image"
        />
      </div>

      {/* BREADCRUMB */}
      <div className="new-arrivals-breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <span>New Arrivals</span>
      </div>

      {/* DESCRIPTION */}
      <div className="new-arrivals-description-section">
        <h1>New Arrivals</h1>

        <p>
          {readMore ? description : shortDescription}
        </p>

        {description.length > 220 && (
          <button
            className="new-arrivals-read-more"
            onClick={() => setReadMore(!readMore)}
          >
            {readMore ? "Read Less" : "Read More"}
          </button>
        )}
      </div>

      {/* PRODUCTS */}
      <div className="new-arrivals-products">

        <div className="new-arrivals-page-heading">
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
