
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import API from "../services/api";
import { useCart } from "../context/CartContext";
import "./ProductDetails.css";
import BestSellers from "../components/BestSellers";
import FeaturedOn from "../components/FeaturedOn";
import { Heart, Share2 } from "lucide-react";
const RECENT_STORAGE_KEY = "lavieRecentlyViewed";

const ProductDetails = () => {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [colorVariants, setColorVariants] = useState([]);
  const [selectedImage, setSelectedImage] = useState("");
  const [selectedColor, setSelectedColor] = useState(null);
  const [recentlyViewed, setRecentlyViewed] = useState([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Accordion state
  const [openSections, setOpenSections] = useState({
    material: false,
    dimensions: false,
    features: false,
  });

  const {
  addToCart,
  toggleWishlist,
  isWishlisted
} = useCart();

  // Open and close accordion sections
  const toggleSection = (section) => {
    setOpenSections((previous) => ({
      ...previous,
      [section]: !previous[section],
    }));
  };

  // Scroll to top when product changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  // Fetch current product and matching colour products
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setError("");
        setProduct(null);
        setColorVariants([]);
        setSelectedImage("");
        setSelectedColor(null);
        setMessage("");

        const response = await API.get(`/products/${id}`);

        const productData = response.data.product || response.data;

        let allProducts = [productData];

        try {
          const allResponse = await API.get("/products");
          const productsData =
            allResponse.data.products || allResponse.data;

          if (Array.isArray(productsData)) {
            allProducts = productsData;
          }
        } catch (listError) {
          console.error("Could not fetch all products:", listError);
        }

        const matchingProducts = allProducts.filter(
          (item) =>
            item.name?.trim().toLowerCase() ===
            productData.name?.trim().toLowerCase()
        );

        if (
          !matchingProducts.some(
            (item) => String(item._id) === String(productData._id)
          )
        ) {
          matchingProducts.push(productData);
        }

        setColorVariants(matchingProducts);
        setProduct(productData);

        const currentColor = productData.colors?.[0] || null;

        setSelectedColor(currentColor);
        setSelectedImage(productData.image || "");

      } catch (error) {
        console.error("Error fetching product:", error);
        setError("Unable to load product. Please try again.");
      }
    };

    fetchProduct();
  }, [id]);

  // Save and display recently viewed products
  useEffect(() => {
    if (!product) return;

    let previousProducts = [];

    try {
      previousProducts =
        JSON.parse(localStorage.getItem(RECENT_STORAGE_KEY)) || [];

      if (!Array.isArray(previousProducts)) {
        previousProducts = [];
      }
    } catch {
      previousProducts = [];
    }

    const otherProducts = previousProducts.filter(
      (item) =>
        item.name?.trim().toLowerCase() !==
        product.name?.trim().toLowerCase()
    );

    const updatedProducts = [
      product,
      ...otherProducts,
    ].slice(0, 8);

    localStorage.setItem(
      RECENT_STORAGE_KEY,
      JSON.stringify(updatedProducts)
    );

    setRecentlyViewed(
      updatedProducts
        .filter(
          (item) =>
            item.name?.trim().toLowerCase() !==
            product.name?.trim().toLowerCase()
        )
        .slice(0, 4)
    );
  }, [product]);

  if (error) {
    return <h2>{error}</h2>;
  }

  if (!product) {
    return <h2>Loading product...</h2>;
  }

  // Images of currently selected colour
  const productImages = [
    product.image,
    ...(product.images || []),
  ].filter(Boolean);

  // Calculate discount
  const discount =
    product.originalPrice > product.price
      ? Math.round(
          ((product.originalPrice - product.price) /
            product.originalPrice) *
            100
        )
      : 0;

  // Select another colour product
  const handleColorSelect = (variant) => {
    const color = variant.colors?.[0] || null;

    setProduct(variant);
    setSelectedColor(color);
    setSelectedImage(variant.image || "");
    setMessage("");
  };

  // Add selected colour product to cart
  const handleAddToCart = () => {
    if (product.stock <= 0) {
      setMessage("Sorry, this product is out of stock.");
      return;
    }

    const cartProduct = {
      ...product,
      selectedColor: selectedColor?.name || "",
    };

    addToCart(cartProduct);
    setMessage("Product added to cart successfully!");
  };

  return (
    <div className="product-details-page">

      {/* BREADCRUMB */}
      <div className="product-breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <Link to="/products">Products</Link>
        <span>/</span>
        <span>{product.name}</span>
      </div>

      {/* MAIN PRODUCT SECTION */}
      <div className="product-details">

        {/* LEFT: PRODUCT GALLERY */}
        <div className="product-gallery">

          {/* THUMBNAILS */}
          {productImages.length > 1 && (
            <div className="product-thumbnails">
              {productImages.map((img, index) => (
                <button
                  type="button"
                  key={`${product._id}-${index}`}
                  className={
                    selectedImage === img
                      ? "active-thumbnail"
                      : ""
                  }
                  onClick={() => setSelectedImage(img)}
                >
                  <img
                    src={img}
                    alt={`${product.name} view ${index + 1}`}
                  />
                </button>
              ))}
            </div>
          )}

         {/* MAIN IMAGE */}
<div className="product-details-image">

  <div className="product-image-actions">

    {/* WISHLIST */}
    <button
      type="button"
      onClick={() => toggleWishlist(product)}
      className={`image-action-btn ${
        isWishlisted(product._id) ? "active" : ""
      }`}
      aria-label="Add to wishlist"
    >
      <Heart
        size={21}
        fill={isWishlisted(product._id) ? "currentColor" : "none"}
      />
    </button>

    {/* SHARE */}
    <button
      type="button"
      className="image-action-btn"
      aria-label="Share product"
      onClick={async () => {
        const shareData = {
          title: product.name,
          text: `Check out ${product.name} on LAVIE!`,
          url: window.location.href,
        };

        try {
          if (navigator.share) {
            await navigator.share(shareData);
          } else {
            await navigator.clipboard.writeText(window.location.href);
            setMessage("Product link copied successfully!");
          }
        } catch (error) {
          if (error.name !== "AbortError") {
            setMessage("Unable to share product.");
          }
        }
      }}
    >
      <Share2 size={20} />
    </button>

  </div>

  <img
    src={selectedImage || product.image}
    alt={product.name}
  />

</div>

        </div>

        {/* RIGHT: PRODUCT INFORMATION */}
        <div className="product-details-info">

          <p className="product-details-category">
            {product.category}
          </p>

          <h1>{product.name}</h1>

          {/* PRICE */}
          <div className="product-details-price">
            <h2>₹{product.price}</h2>

            {discount > 0 && (
              <>
                <del>₹{product.originalPrice}</del>
                <span className="product-discount">
                  SAVE {discount}%
                </span>
              </>
            )}
          </div>

          <p className="product-tax-info">
            Inclusive of all taxes.
          </p>

          {/* DESCRIPTION */}
          <div className="product-description-section">
            <p>{product.description}</p>
          </div>

          {/* COLOUR SELECTION */}
          {colorVariants.length > 0 && (
            <div className="product-colors">
              <h3>
                Colour:{" "}
                <span>
                  {selectedColor?.name || "Select Colour"}
                </span>
              </h3>

              <div className="color-options">
                {colorVariants.map((variant) => {
                  const color = variant.colors?.[0];

                  if (!color) return null;

                  return (
                    <button
                      type="button"
                      key={variant._id}
                      className={
                        String(product._id) === String(variant._id)
                          ? "selected-color"
                          : ""
                      }
                      onClick={() => handleColorSelect(variant)}
                      title={color.name}
                      aria-label={color.name}
                    >
                      {color.image || variant.image ? (
                        <img
                          src={color.image || variant.image}
                          alt={color.name}
                        />
                      ) : (
                        <span
                          className="color-fallback"
                          style={{
                            backgroundColor: color.code || "#ccc",
                          }}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* ACTIVE OFFERS */}
          <div className="product-offers">
            <h3>ACTIVE OFFERS</h3>

            {discount > 0 ? (
              <div className="offer-card">
                <p>
                  <strong>{discount}% OFF</strong>
                </p>
                <span>
                  You save ₹
                  {product.originalPrice - product.price}
                  {" "}on this product.
                </span>
              </div>
            ) : (
              <div className="offer-card">
                <p>
                  Explore our collection of Lavie products.
                </p>
              </div>
            )}
          </div>

          {/* STOCK */}
          <p className="product-details-stock">
            {product.stock > 0
              ? `In Stock (${product.stock} available)`
              : "Out of Stock"}
          </p>

          {/* ADD TO CART */}
          <div className="product-details-buttons">
            <button
              className="add-cart-btn"
              onClick={handleAddToCart}
              disabled={product.stock <= 0}
            >
              {product.stock <= 0
                ? "OUT OF STOCK"
                : "ADD TO CART"}
            </button>
          </div>

          {message && (
            <p className="product-details-message">
              {message}
            </p>
          )}

          {/* PRODUCT INFORMATION ACCORDIONS */}
          <div className="product-information">

            {/* MATERIAL */}
            {product.material && (
              <div className="product-extra-info">
                <button
                  type="button"
                  className="product-accordion-heading"
                  onClick={() => toggleSection("material")}
                  aria-expanded={openSections.material}
                >
                  <span>Material</span>
                  <span className="accordion-arrow">
                    {openSections.material ? "⌃" : "⌄"}
                  </span>
                </button>

                {openSections.material && (
                  <div className="product-accordion-content">
                    <p>{product.material}</p>
                  </div>
                )}
              </div>
            )}

            {/* DIMENSIONS */}
            {product.dimensions && (
              <div className="product-extra-info">
                <button
                  type="button"
                  className="product-accordion-heading"
                  onClick={() => toggleSection("dimensions")}
                  aria-expanded={openSections.dimensions}
                >
                  <span>Dimensions</span>
                  <span className="accordion-arrow">
                    {openSections.dimensions ? "⌃" : "⌄"}
                  </span>
                </button>

                {openSections.dimensions && (
                  <div className="product-accordion-content">
                    <p>{product.dimensions}</p>
                  </div>
                )}
              </div>
            )}

            {/* KEY FEATURES */}
            {product.features?.length > 0 && (
              <div className="product-extra-info">
                <button
                  type="button"
                  className="product-accordion-heading"
                  onClick={() => toggleSection("features")}
                  aria-expanded={openSections.features}
                >
                  <span>Key Features</span>
                  <span className="accordion-arrow">
                    {openSections.features ? "⌃" : "⌄"}
                  </span>
                </button>

                {openSections.features && (
                  <div className="product-accordion-content">
                    <ul>
                      {product.features.map((feature, index) => (
                        <li key={index}>{feature}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {/* CARE INSTRUCTIONS */}
            {product.careInstructions && (
              <div className="product-extra-info">
                <h3>Care Instructions</h3>
                <p>{product.careInstructions}</p>
              </div>
            )}

          </div>

        </div>
      </div>

      {/* PICK UP WHERE YOU LEFT OFF */}
      {recentlyViewed.length > 0 && (
        <section className="recently-viewed-section">

          <p className="recently-viewed-subtitle">
            PICK UP WHERE YOU LEFT OFF
          </p>

          <h2>RECENTLY VIEWED</h2>

          <div className="recently-viewed-grid">
            {recentlyViewed.map((item) => (
              <div
                className="recently-viewed-card"
                key={item._id}
              >
                <Link
                  to={`/product/${item._id}`}
                  className="recently-viewed-image"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                  />
                </Link>

                <h3>{item.name}</h3>

                <p className="recently-viewed-price">
                  ₹{item.price}

                  {item.originalPrice > item.price && (
                    <del> ₹{item.originalPrice}</del>
                  )}
                </p>

                <Link
                  to={`/product/${item._id}`}
                  className="recently-viewed-button"
                >
                  VIEW PRODUCT
                </Link>
              </div>
            ))}
          </div>

        </section>
      )}
<BestSellers />
<FeaturedOn />
    </div>
    
  );
};

export default ProductDetails;
