
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import API from "../services/api";
import "./VideoProducts.css";

const videoProducts = [
  {
    video: "https://cdn.shopify.com/s/files/1/0555/8658/6685/files/tn_f0bc71eb-5cf4-4ae7-a38a-7cabc74cffc6.mp4?v=1785742807",
    name: "Dazzle Medium Off White Frame Bag"
  },
  {
    video: "https://cdn.shopify.com/s/files/1/0555/8658/6685/files/tn_cd9c467e-eea2-47ad-91a5-52ab37c6b04a.mp4?v=1788849416",
    name: "Quare Large Black Handbag"
  },
  {
    video: "https://cdn.shopify.com/s/files/1/0555/8658/6685/files/tn_97bfdc15-70e5-4e56-9c48-10019a53647c.mp4?v=1785742806",
    name: "Quare Large Dark Tan Laptop Handbag"
  },
  {
    video: "https://cdn.shopify.com/s/files/1/0555/8658/6685/files/tn_485e24a8-ffa5-4b88-8a6d-4c26c9eed044.mp4?v=1785144044",
    name: "Parallel Small Beige Handbag"
  },
  {
    video: "https://cdn.shopify.com/s/files/1/0555/8658/6685/files/tn_3c3e07d2-0474-45b3-a108-41f7093e6757.mp4?v=1786444946",
    name: "Spectra Medium Black & Black Laptop Briefcase"
  },
  {
    video: "https://cdn.shopify.com/s/files/1/0555/8658/6685/files/tn_f56d2c56-61f7-4377-9094-91f37ce6a8e8.mp4?v=1785143403",
    name: "Dream Eau De Parfum 75 Ml Azure Perfume"
  },
  {
    video: "https://cdn.shopify.com/s/files/1/0555/8658/6685/files/tn_a3a2b434-ac64-438f-8aa2-8aef81368932.mp4?v=1785138009",
    name: "Maryland Colourblock Extra Large Tan Laptop Handbag"
  }
];

function VideoProducts() {
  const sliderRef = useRef(null);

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
        console.log("Error fetching video products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const scrollVideos = (direction) => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({
        left: direction * sliderRef.current.clientWidth * 0.8,
        behavior: "smooth"
      });
    }
  };

  return (
    <section className="video-products-section">

      <div className="video-products-heading">
        <p>STYLE IN MOTION</p>
        <h2>Discover Our Collection</h2>
      </div>

      <div className="video-slider-wrapper">

        <button
          className="video-arrow video-arrow-left"
          onClick={() => scrollVideos(-1)}
          aria-label="Previous videos"
        >
          <ChevronLeft size={24} />
        </button>

        <div className="video-container" ref={sliderRef}>

          {videoProducts.map((videoProduct, index) => {

            const product = products.find(
              (item) =>
                item.name?.trim().toLowerCase() ===
                videoProduct.name.trim().toLowerCase()
            );

            return (
              <div className="section-video" key={index}>

                {product ? (
                  <Link
                    to={`/product/${product._id}`}
                    className="video-product-link"
                  >
                    <video
                      src={videoProduct.video}
                      autoPlay
                      loop
                      muted
                      playsInline
                    />
                  </Link>
                ) : (
                  <video
                    src={videoProduct.video}
                    autoPlay
                    loop
                    muted
                    playsInline
                  />
                )}

                {product && (
                  <div className="product-info">

                    <Link
                      to={`/product/${product._id}`}
                      className="video-product-image"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                      />
                    </Link>

                    <div className="video-product-details">

                      <p className="product-name">
                        {product.name}
                      </p>

                      <p className="product-price">
                        <strong>₹{product.price}</strong>

                        {product.originalPrice > product.price && (
                          <del>₹{product.originalPrice}</del>
                        )}
                      </p>

                      <Link
                        to={`/product/${product._id}`}
                        className="video-view-product"
                      >
                        VIEW PRODUCT
                      </Link>

                    </div>

                  </div>
                )}

                {!loading && !product && (
                  <p className="video-product-not-found">
                    Product not found in collection
                  </p>
                )}

              </div>
            );
          })}

        </div>

        <button
          className="video-arrow video-arrow-right"
          onClick={() => scrollVideos(1)}
          aria-label="Next videos"
        >
          <ChevronRight size={24} />
        </button>

      </div>
    </section>
  );
}

export default VideoProducts;
