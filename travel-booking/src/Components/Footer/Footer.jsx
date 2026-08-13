import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-about">
          <h2>TravelBook</h2>

          <p>
            Your simple platform for discovering
            destinations, hotels and travel packages.
          </p>
        </div>

        <div className="footer-links">

          <h3>Quick Links</h3>

          <Link to="/">Home</Link>
          <Link to="/destinations">Destinations</Link>
          <Link to="/hotels">Hotels</Link>
          <Link to="/packages">Packages</Link>
          <Link to="/contact">Contact</Link>

        </div>

        <div className="footer-contact">

          <h3>Contact</h3>

          <p>Email: support@travelbook.com</p>
          <p>Phone: +91 98765 43210</p>
          <p>India</p>

        </div>

      </div>

      <div className="footer-bottom">
        © 2026 TravelBook. All rights reserved.
      </div>

    </footer>
  );
}

export default Footer;