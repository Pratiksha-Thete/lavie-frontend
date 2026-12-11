
import { Link } from "react-router-dom";
import "./ShopByCategory.css";

import slingBag from "../assets/sling.jpg";
import toteBag from "../assets/tote.jpg";
import clutchBag from "../assets/wallet.jpg";
import satchelBag from "../assets/sachellbag.jpg";

const categories = [
  {
    name: "Sling Bags",
    image: slingBag,
    path: "/sling-bags"
  },
  {
    name: "Tote & Large Bags",
    image: toteBag,
    path: "/tote-large-bags"
  },
  {
    name: "Clutch & Wallets",
    image: clutchBag,
    path: "/clutch-wallets"
  },
  {
    name: "Satchel Bags",
    image: satchelBag,
    path: "/satchel-bags"
  }
];

function ShopByCategory() {
  return (
    <section className="category-section">
      <div className="category-heading">
        <p>EXPLORE OUR COLLECTION</p>
        <h2>Shop By Category</h2>
        <span>Find the perfect bag for every occasion.</span>
      </div>

      <div className="category-grid">
        {categories.map((category) => (
          <Link
            to={category.path}
            className="category-card"
            key={category.name}
          >
            <div className="category-image">
              <img src={category.image} alt={category.name} />
            </div>

            <h3>{category.name}</h3>
            <span>EXPLORE COLLECTION →</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default ShopByCategory;
