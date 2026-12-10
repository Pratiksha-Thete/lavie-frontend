
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import API from "../services/api";
import { useCart } from "../context/CartContext";
import bestsellers from "../assets/bestsellers.jpg";
import "./AllBestSellers.css";

function AllBestSellers() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showFullDescription, setShowFullDescription] = useState(true);

  const { toggleWishlist, isWishlisted } = useCart();

  useEffect(() => {
    const fetchBestSellers = async () => {
      try {
        const response = await API.get("/products");

        const data = Array.isArray(response.data)
          ? response.data
          : response.data.products || [];

        setProducts(
          data.filter((product) => product.isFeatured === true)
        );
      } catch (error) {
        console.log("Error fetching best sellers:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBestSellers();
  }, []);

  return (
    <section className="all-best-sellers">

      {/* HERO SECTION */}
      <div className="best-sellers-hero">

        <div className="best-sellers-hero-content">

          <div className="best-sellers-breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>Bestseller Bags for Women</span>
          </div>

          <h1>Bestseller Bags for Women</h1>

          <p>
            Explore Lavie’s bestselling bags for women, loved for
            their stylish designs, useful storage and easy-to-carry
            styles. From spacious totes and handbags to versatile
            sling bags, laptop bags and satchels, find popular
            options made for everyday use, work, travel and
            special occasions.
          </p>

          

        </div>

        <div className="best-sellers-hero-image">
          <img
            src={bestsellers}
            alt="Lavie bestselling bags for women"
          />
        </div>

      </div>

      {/* PRODUCTS SECTION */}
      <div className="all-best-sellers-products">

        <div className="all-best-sellers-heading">
          <p>OUR CUSTOMER FAVOURITES</p>
          <h2>All Best Sellers</h2>
          <span>Explore the bags everyone loves.</span>
        </div>

        {loading ? (
          <p className="loading-text">Loading products...</p>
        ) : products.length === 0 ? (
          <p className="loading-text">
            No featured products available yet.
          </p>
        ) : (
          <div className="all-best-sellers-grid">

            {products.map((product) => {
              const wishlisted = isWishlisted(product._id);

              return (
                <div className="best-seller-card" key={product._id}>

                  <div className="best-seller-image">

                    <Link to={`/product/${product._id}`}>
                      <img
                        src={product.image}
                        alt={product.name}
                      />
                    </Link>

                    <span className="best-seller-tag">
                      BESTSELLER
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
                      title={
                        wishlisted
                          ? "Remove from wishlist"
                          : "Add to wishlist"
                      }
                    >
                      <Heart
                        size={22}
                        fill={
                          wishlisted ? "currentColor" : "none"
                        }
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
        )}

      </div>

    </section>
  );
}

export default AllBestSellers;
