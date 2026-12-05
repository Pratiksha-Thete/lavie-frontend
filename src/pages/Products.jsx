
import { useEffect, useState } from "react";
import API from "../services/api";
import "./Products.css";

import { useNavigate } from "react-router-dom";
import { Heart } from "lucide-react";
import { useCart } from "../context/CartContext";

const Products = () => {
  const navigate = useNavigate();

  const { toggleWishlist, isWishlisted } = useCart();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await API.get("/products");

        const data = Array.isArray(response.data)
          ? response.data
          : response.data.products || [];

        setProducts(data);
      } catch (error) {
        console.log("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) return <h2>Loading products...</h2>;

  return (
    <div className="products-container">
      <h1>Our Collection</h1>

      {products.length === 0 ? (
        <p className="loading-text">No products available yet.</p>
      ) : (
        <div className="products-grid">
          {products.map((product) => {
            const wishlisted = isWishlisted(product._id);

            return (
              <div className="product-card" key={product._id}>

                {/* Product Image */}
                <div className="product-image-wrapper">
                  <img src={product.image} alt={product.name} />

                  {/* Wishlist Heart */}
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
                      fill={wishlisted ? "currentColor" : "none"}
                    />
                  </button>
                </div>

                {/* Product Information */}
                <h3>{product.name}</h3>

                <p>{product.description}</p>

                <div className="product-prices">
                  <strong>₹{product.price}</strong>

                  {product.originalPrice > product.price && (
                    <del>₹{product.originalPrice}</del>
                  )}
                </div>

                {/* View Product */}
                <button
                  className="view-product"
                  onClick={() => navigate(`/product/${product._id}`)}
                >
                  VIEW PRODUCT
                </button>

              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Products;
