
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api";
import { useCart } from "../context/CartContext";

const ProductDetails = () => {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [message, setMessage] = useState("");

  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await API.get(`/products/${id}`);
        setProduct(response.data.product || response.data);
      } catch (error) {
        console.log("Error fetching product:", error);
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

  if (!product) return <h2>Loading product...</h2>;

  return (
    <div className="product-details">
      <img src={product.image} alt={product.name} />

      <div>
        <h1>{product.name}</h1>
        <p>{product.description}</p>

        <h2>₹{product.price}</h2>
        <del>₹{product.originalPrice}</del>

        <p>Available Stock: {product.stock}</p>

        <button
          onClick={handleAddToCart}
          disabled={product.stock <= 0}
        >
          {product.stock <= 0 ? "OUT OF STOCK" : "ADD TO CART"}
        </button>

        {message && <p>{message}</p>}
      </div>
    </div>
  );
};

export default ProductDetails;
