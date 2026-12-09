
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api";
import { useCart } from "../context/CartContext";
import "./ProductDetails.css";

const ProductDetails = () => {
  const { id } = useParams();
useEffect(() => {
  window.scrollTo({
    top: 0,
    left: 0,
    behavior: "instant"
  });
}, [id]);
  const [product, setProduct] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setError("");

        const response = await API.get(`/products/${id}`);

        setProduct(response.data.product || response.data);
      } catch (error) {
        console.log("Error fetching product:", error);
        setError("Unable to load product. Please try again.");
      }
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    if (product.stock <= 0) {
      setMessage("Sorry, this product is out of stock.");
      return;
    }

    addToCart(product);
    setMessage("Product added to cart successfully!");
  };

  if (error) {
    return <h2>{error}</h2>;
  }

  if (!product) {
    return <h2>Loading product...</h2>;
  }

  return (
    <div className="product-details">

      {/* PRODUCT IMAGE */}
      <div className="product-details-image">
        <img src={product.image} alt={product.name} />
      </div>

      {/* PRODUCT INFORMATION */}
      <div className="product-details-info">

        <p className="product-details-category">
          {product.category}
        </p>

        <h1>{product.name}</h1>

        <div className="product-details-price">
          <h2>₹{product.price}</h2>

          {product.originalPrice > product.price && (
            <del>₹{product.originalPrice}</del>
          )}
        </div>

        <p className="product-details-description">
          {product.description}
        </p>

        <p className="product-details-stock">
          {product.stock > 0
            ? `In Stock (${product.stock} available)`
            : "Out of Stock"}
        </p>

        <div className="product-details-buttons">
          <button
            className="add-cart-btn"
            onClick={handleAddToCart}
            disabled={product.stock <= 0}
          >
            {product.stock <= 0 ? "OUT OF STOCK" : "ADD TO CART"}
          </button>
        </div>

        {message && (
          <p className="product-details-message">
            {message}
          </p>
        )}

      </div>
    </div>
  );
};

export default ProductDetails;
