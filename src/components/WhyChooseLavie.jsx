
import { Gem, Sparkles, BriefcaseBusiness, Heart } from "lucide-react";
import "./WhyChooseLavie.css";

import lavieeuse from "../assets/lavieee.png";

function WhyChooseLavie() {
  const benefits = [
    {
      icon: <Gem />,
      title: "Quality & Craftsmanship",
      description:
        "Thoughtful details and carefully designed styles."
    },
    {
      icon: <Sparkles />,
      title: "Elegant Designs",
      description:
        "Beautiful styles that complement your everyday look."
    },
    {
      icon: <BriefcaseBusiness />,
      title: "Everyday Versatility",
      description:
        "Perfect handbags for work, outings and special occasions."
    },
    {
      icon: <Heart />,
      title: "Made for Your Style",
      description:
        "Discover a handbag that reflects your personality."
    }
  ];

  return (
    <section className="why-lavie-section">

      <div className="why-lavie-heading">
        <span>THE LAVIE EXPERIENCE</span>
        <h2>WHY CHOOSE LAVIE?</h2>
        <p>
          More than just bags — a lifestyle of elegance,
          confidence and style.
        </p>
      </div>

      <div className="why-lavie-container">

        {/* PRODUCT IMAGE */}
        <div className="why-lavie-image">
          <img
            src={lavieeuse}
            alt="LAVIE handbag collection"
          />
        </div>

        {/* BENEFITS */}
        <div className="why-lavie-benefits">

          {benefits.map((benefit, index) => (
            <div className="why-lavie-card" key={index}>

              <div className="why-lavie-icon">
                {benefit.icon}
              </div>

              <h3>{benefit.title}</h3>

              <p>{benefit.description}</p>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default WhyChooseLavie;
