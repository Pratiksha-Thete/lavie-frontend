
import { useState, useEffect } from "react";

import banner1 from "../assets/10007.jpg";
import banner2 from "../assets/10086.png";
import banner3 from "../assets/10087.png";
import banner4 from "../assets/10088.png";
import banner5 from "../assets/10089.jpg";

import "./HeroBanner.css";

const banners = [banner1, banner2, banner3, banner4, banner5];

function HeroBanner() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % banners.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isPaused]);

  const prevSlide = () => {
    setCurrentIndex((prev) =>
      (prev - 1 + banners.length) % banners.length
    );
  };

  const nextSlide = () => {
    setCurrentIndex((prev) =>
      (prev + 1) % banners.length
    );
  };

  return (
    <section
      className="hero-banner"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <img
        src={banners[currentIndex]}
        alt={`Lavie collection ${currentIndex + 1}`}
      />

      <button className="slider-arrow prev" onClick={prevSlide}>
        &#10094;
      </button>

      <button className="slider-arrow next" onClick={nextSlide}>
        &#10095;
      </button>

      <div className="slider-dots">
        {banners.map((_, index) => (
          <button
            key={index}
            className={currentIndex === index ? "dot active" : "dot"}
            onClick={() => setCurrentIndex(index)}
            aria-label={`Go to banner ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}

export default HeroBanner;
