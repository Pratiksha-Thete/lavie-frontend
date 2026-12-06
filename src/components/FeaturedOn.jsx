
import "./FeaturedOn.css";

const logos = [
  {
    name: "Grazia",
    image:
      "https://www.lavieworld.com/cdn/shop/files/Grazia_Logo.png?v=1768378496&width=270",
  },
  {
    name: "Vogue",
    image:
      "https://www.lavieworld.com/cdn/shop/files/Vogue__magazine_-Logo.wine.png?v=1768378495&width=270",
  },
  {
    name: "Cosmopolitan",
    image:
      "https://www.lavieworld.com/cdn/shop/files/Cosmopolitan__2.png?v=1768378495&width=270",
  },
  {
    name: "ELLE",
    image:
      "https://www.lavieworld.com/cdn/shop/files/png-clipart-logo-elle-magazine-brand-product-i-love-new-york-angle-text-removebg-preview.png?v=1768389698&width=270",
  },
  {
    name: "Harper's Bazaar",
    image:
      "https://www.lavieworld.com/cdn/shop/files/Harper_s_Bazaar_Logo_svg.png?v=1768378496&width=270",
  },
];

function FeaturedOn() {
  const repeatedLogos = [...logos, ...logos];

  return (
    <section className="featured-section">
      <h2>FEATURED ON</h2>

      <div className="featured-marquee">
        <div className="featured-track">
          {repeatedLogos.map((logo, index) => (
            <div className="featured-logo" key={index}>
              <img src={logo.image} alt={logo.name} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeaturedOn;
