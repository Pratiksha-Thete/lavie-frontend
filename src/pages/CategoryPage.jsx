
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";
import "./CategoryPage.css";

import slingBag from "../assets/sling_bag.jpg";
import toteAndOffice from "../assets/tote_and_office_desktop.jpg";
import clutchWallets from "../assets/clutch_wallets_hero.png";
import satchelBags from "../assets/hb_and_satchel_desktop.jpg";

const categoryDetails = {
  Handbags: {
    title: "Handbags for Women",
    image: slingBag,
    description:
      "Explore our collection of handbags for women, designed to bring together style, comfort and everyday functionality. From stylish sling bags to spacious totes and elegant satchel bags, discover designs for every occasion."
  },

  Wallets: {
    title: "Wallets for Women",
    image: clutchWallets,
    description:
      "Discover elegant clutches and wallets for women, designed to complement your everyday style and special occasions. Explore beautiful designs, practical details and sophisticated finishes."
  },

  "Sling Bags": {
    title: "Sling Bags for Women",
    image: slingBag,
    description:
      "Discover Lavie's collection of premium sling bags for women, designed to add style and convenience to your everyday routine. From shopping and office days to casual outings, our collection features trendy designs, comfortable straps and practical compartments. Whether you're looking for ladies sling bags, a chic sling purse for women, or stylish sling bags for women, find the perfect bag for every occasion."
  },

  "Tote & Large Bags": {
    title: "Tote Bag for Women",
    image: toteAndOffice,
    description:
      "Carry more, without compromising on style, with our collection of tote bags for women. Designed for modern lifestyles, our collection features spacious interiors, durable designs and elegant finishes that are perfect for work, shopping and everyday use. Discover stylish tote bags for women that keep your essentials organised while adding a sophisticated touch to your look."
  },

  "Clutch & Wallets": {
    title: "Clutch & Potli for Women",
    image: clutchWallets,
    description:
      "Discover clutch and potli bags for women, designed to complement festive, wedding and special-occasion outfits. Choose from elegant silhouettes, intricate details and compact designs that keep your essentials close at hand. From traditional potlis to contemporary clutches, find styles that add a graceful finishing touch to your ensemble."
  },

  "Satchel Bags": {
    title: "Satchel Bags for Women",
    image: satchelBags,
    description:
      "Upgrade your everyday fashion with our collection of satchel bags for women, designed to bring a perfect mix of classic style and modern functionality. With structured shapes, elegant designs and convenient storage, these bags are ideal for work, outings and daily use. Explore ladies satchel bags and satchel handbags for women that add a polished touch to your wardrobe while keeping your essentials organised."
  }
};

const CategoryPage = ({ category }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [readMore, setReadMore] = useState(false);

  const details = categoryDetails[category];

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);

        const response = await API.get("/products");

        const allProducts = Array.isArray(response.data)
          ? response.data
          : response.data.products || [];

        let filteredProducts = [];

        if (category === "Handbags") {
          filteredProducts = allProducts.filter((product) =>
            ["Sling Bags", "Tote & Large Bags", "Satchel Bags"].includes(
              product.category
            )
          );
        } else if (category === "Wallets") {
          filteredProducts = allProducts.filter((product) =>
            ["Clutch & Wallets", "Clutch & Wallet"].includes(
              product.category
            )
          );
        } else if (category === "Clutch & Wallets") {
          filteredProducts = allProducts.filter((product) =>
            ["Clutch & Wallets", "Clutch & Wallet"].includes(
              product.category
            )
          );
        } else {
          filteredProducts = allProducts.filter(
            (product) => product.category === category
          );
        }

        setProducts(filteredProducts);
      } catch (error) {
        console.error("Error fetching category products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [category]);

  useEffect(() => {
    setReadMore(false);
  }, [category]);

  if (!details) {
    return (
      <div className="category-products-loading">
        Category not found.
      </div>
    );
  }

  const description = details.description;
  const shortDescription =
    description.length > 220
      ? `${description.slice(0, 220)}...`
      : description;

  return (
    <section className="category-products-page">

      {/* CATEGORY HERO BANNER */}
      <div className="category-hero">
        <img
          src={details.image}
          alt={details.title}
          className="category-hero-image"
        />
      </div>

      {/* BREADCRUMB */}
      <div className="category-breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <span>{details.title}</span>
      </div>

      {/* CATEGORY DESCRIPTION */}
      <div className="category-description-section">
        <h1>{details.title}</h1>

        <p>
          {readMore ? description : shortDescription}
        </p>

        {description.length > 220 && (
          <button
            className="category-read-more"
            onClick={() => setReadMore(!readMore)}
          >
            {readMore ? "Read Less" : "Read More"}
          </button>
        )}
      </div>

      {/* PRODUCTS */}
      <div className="category-product-section">

        <div className="category-product-heading">
          <h2>Explore Our Collection</h2>
          <span>{products.length} Products</span>
        </div>

        {loading ? (
          <div className="category-products-loading">
            Loading products...
          </div>
        ) : products.length === 0 ? (
          <div className="category-empty">
            <h2>No products found</h2>
            <p>Products in this collection will appear here.</p>
          </div>
        ) : (
          <div className="category-products-grid">
            {products.map((product) => (
              <Link
                to={`/product/${product._id}`}
                className="category-product-card"
                key={product._id}
              >
                <div className="category-product-image">
                  <img
                    src={product.image}
                    alt={product.name}
                  />
                </div>

                <h3>{product.name}</h3>

                <p>₹{product.price}</p>

                <span>VIEW PRODUCT</span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default CategoryPage;
