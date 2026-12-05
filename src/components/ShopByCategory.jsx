
import { Link } from "react-router-dom";
import "./ShopByCategory.css";

import slingBag from "../assets/10082.jpg";
import toteBag from "../assets/10083.jpg";
import clutchBag from "../assets/10084.jpg";
import satchelBag from "../assets/10085.jpg";

const categories = [
  { name: "Sling Bags", image: slingBag },
  { name: "Tote & Large Bags", image: toteBag },
  { name: "Clutch & Wallets", image: clutchBag },
  { name: "Satchel Bags", image: satchelBag }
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
        {categories.map((category, index) => (
          <Link
            to="/products"
            className="category-card"
            key={index}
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
