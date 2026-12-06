
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";
import "./Spotlight.css";

function Spotlight() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await API.get("/products");

        const data = Array.isArray(response.data)
          ? response.data
          : response.data.products || [];

        const spotlightProducts = data
          .filter((product) => product.isSpotlight === true)
          .slice(0, 4);

        setProducts(spotlightProducts);
      } catch (error) {
        console.log("Error fetching spotlight products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <section className="spotlight-section">
      <div className="spotlight-heading">
        <p>DISCOVER YOUR STYLE</p>
        <h2>IN THE SPOTLIGHT</h2>
      </div>

      {loading ? (
        <p className="spotlight-message">
          Loading products...
        </p>
      ) : products.length === 0 ? (
        <p className="spotlight-message">
          No spotlight products available.
        </p>
      ) : (
        <div className="spotlight-grid">
          {products.map((product) => (
            <div className="spotlight-card" key={product._id}>
              <Link
                to={`/product/${product._id}`}
                className="spotlight-image"
              >
                <img
                  src={product.image}
                  alt={product.name}
                />
              </Link>

              <div className="spotlight-info">
                <h3>{product.name}</h3>

                <div className="spotlight-price">
                  <strong>₹{product.price}</strong>

                  {product.originalPrice > product.price && (
                    <del>₹{product.originalPrice}</del>
                  )}
                </div>

                <Link
                  to={`/product/${product._id}`}
                  className="spotlight-view"
                >
                  VIEW PRODUCT
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="spotlight-view-all">
        <Link to="/best-sellers">VIEW ALL</Link>
      </div>
    </section>
  );
}

export default Spotlight;
