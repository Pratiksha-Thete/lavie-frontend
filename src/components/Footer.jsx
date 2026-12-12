
import { Link } from "react-router-dom";
import { Mail } from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaXTwitter,
  FaWhatsapp
} from "react-icons/fa6";

import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">

      {/* NEWSLETTER */}

      <div className="newsletter">

        <div className="newsletter-text">
          <h2>SUBSCRIBE NOW</h2>

          <p>
            Be the first to know about new arrivals,
            exclusive offers and more!
          </p>
        </div>

        <div className="newsletter-form">

          <div className="subscribe-row">

            <div className="email-box">
              <input
                type="email"
                placeholder="Enter your email"
                aria-label="Enter your email"
              />
              <Mail />
            </div>

            <button type="button">
              SUBSCRIBE
            </button>

          </div>

          <label className="terms">
            <input type="checkbox" defaultChecked />

            <span>
              By subscribing, you agree to Lavie World
              <a href="#"> Terms of Use </a>
              and
              <a href="#"> Privacy Policy</a>
            </span>
          </label>

        </div>
      </div>


      {/* FOOTER CONTENT */}

      <div className="footer-content">

        {/* CUSTOMER SERVICE */}

        <div className="footer-column">
          <h3>CUSTOMER SERVICE</h3>

          <Link to="/account">My Account</Link>
          <Link to="/account">My Orders</Link>
          <a href="#">Track My Order</a>
          <a href="#">Corporate/Bulk Orders</a>
          <a href="#">Returns & Exchanges</a>
          <a href="#">Warranty</a>
          <a href="#">Contact Us</a>
          <a href="#">Internal Product Issue Tracker</a>
        </div>


        {/* LAVIE WORLD */}

        <div className="footer-column">
          <h3>LAVIE WORLD</h3>

          <a href="#">About Us</a>
          <a href="#">Blog</a>
          <a href="#">Investors</a>
          <a href="#">Our Stores</a>
          <Link to="/products">Our Handbags</Link>
        </div>


        {/* POLICIES */}

        <div className="footer-column">
          <h3>POLICIES</h3>

          <a href="#">Terms & Conditions</a>
          <a href="#">Terms Of Service</a>
          <a href="#">Refund Policy</a>
          <a href="#">Privacy Policy</a>
          <a href="#">Shipping Policy</a>
        </div>


        {/* ADDRESS */}

        <div className="footer-column address-column">
          <h3>ADDRESS</h3>

          <p>
            <strong>Corporate Address:</strong><br />
            401, Ackruti Star, Opp. Ackruti Centre Point,
            Central Road, MIDC, Andheri East, Mumbai-400093.
          </p>

          <p>
            <strong>Helpline Number:</strong><br />
            <a href="tel:+917447707733">
              +91 7447707733
            </a>
          </p>

          <p>
            <strong>Operational Timing:</strong><br />
            10am to 6pm Mon-Fri
          </p>

          <p>
            <strong>Support Email:</strong><br />
            <a href="mailto:support@lavieworld.com">
              support@lavieworld.com
            </a>
          </p>
        </div>

      </div>


      {/* SOCIAL MEDIA */}

      <div className="social-section">
        <h2>Follow Us On</h2>

        <div className="social-icons">

          <a href="#" aria-label="Facebook">
            <FaFacebookF />
          </a>

          <a href="#" aria-label="X">
            <FaXTwitter />
          </a>

          <a href="#" aria-label="Instagram">
            <FaInstagram />
          </a>

          <a href="#" aria-label="YouTube">
            <FaYoutube />
          </a>

          <a href="#" aria-label="WhatsApp">
            <FaWhatsapp />
          </a>

        </div>
      </div>


      {/* COPYRIGHT */}

      <div className="copyright">
        © {new Date().getFullYear()} - Lavie World
      </div>

    </footer>
  );
}

export default Footer;
