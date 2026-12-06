
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";
import picture2 from "../assets/picture_swap.jpg";
import picture1 from "../assets/picture_swap2.jpg";
import "./PictureSwap.css";

function PictureSwap() {
  const [position, setPosition] = useState(50);
  const [products, setProducts] = useState([]);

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
      }
    };

    fetchProducts();
  }, []);

  const beigeProduct = products.find(
    (product) => product.name?.trim().toLowerCase() === "beige bag"
  );

  const maroonProduct = products.find(
    (product) => product.name?.trim().toLowerCase() === "maroon bag"
  );

  return (
    <section className="picture-swap-section">
      <div className="picture-swap-heading">
        <h2>SWITCH TO SLIDE</h2>
      </div>

      <div className="comparison-container">
        {/* Beige image */}
        <img
          src={picture1}
          alt="Beige bag"
          className="comparison-image"
        />

        {/* Maroon image */}
        <img
          src={picture2}
          alt="Maroon bag"
          className="comparison-image comparison-overlay"
          style={{
            clipPath: `inset(0 0 0 ${position}%)`,
          }}
        />

        {/* Beige product information */}
        <div
          className="comparison-product comparison-beige"
          style={{
            clipPath: `inset(0 ${100 - position}% 0 0)`,
          }}
        >
          <div className="comparison-product-info">
            <span>Beige</span>

            {beigeProduct && (
              <Link to={`/product/${beigeProduct._id}`}>
                View product
              </Link>
            )}
          </div>
        </div>

        {/* Maroon product information */}
        <div
          className="comparison-product comparison-maroon"
          style={{
            clipPath: `inset(0 0 0 ${position}%)`,
          }}
        >
          <div className="comparison-product-info">
            <span>Maroon</span>

            {maroonProduct && (
              <Link to={`/product/${maroonProduct._id}`}>
                View product
              </Link>
            )}
          </div>
        </div>

        {/* Draggable divider */}
        <div
          className="comparison-divider"
          style={{ left: `${position}%` }}
        >
          <span className="comparison-handle">‹ ›</span>
        </div>

        <input
          type="range"
          min="0"
          max="100"
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          className="comparison-range"
          aria-label="Compare Beige and Maroon bags"
        />
      </div>
    </section>
  );
}

export default PictureSwap;
