import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <div className="home">

      {/* Hero Section */}
      <section className="hero">

        <div className="hero-content">

          <p className="hero-small">
            DISCOVER • EXPLORE • TRAVEL
          </p>

          <h1>
            Explore The World
            <br />
            With TravelBook
          </h1>

          <p className="hero-description">
            Discover beautiful destinations, comfortable hotels,
            and exciting travel packages all in one place.
          </p>

          <div className="hero-buttons">
            <Link to="/destinations" className="primary-btn">
              Explore Destinations
            </Link>

            <Link to="/packages" className="secondary-btn">
              View Packages
            </Link>
          </div>

        </div>

      </section>

      {/* Search Section */}
      <section className="search-section">

        <div className="search-box">

          <div className="search-field">
            <label>Destination</label>
            <input
              type="text"
              placeholder="Where do you want to go?"
            />
          </div>

          <div className="search-field">
            <label>Check-in</label>
            <input type="date" />
          </div>

          <div className="search-field">
            <label>Check-out</label>
            <input type="date" />
          </div>

          <div className="search-field">
            <label>Guests</label>
            <input
              type="number"
              min="1"
              placeholder="Guests"
            />
          </div>

          <button className="search-btn">
            Search
          </button>

        </div>

      </section>

      {/* Features */}
      <section className="features-section">

        <div className="section-heading">
          <p>WHY CHOOSE US</p>
          <h2>Everything You Need For Your Trip</h2>
        </div>

        <div className="feature-grid">

          <div className="feature-card">
            <div className="feature-icon">🌍</div>
            <h3>Best Destinations</h3>
            <p>
              Explore beautiful destinations and
              discover new places.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🏨</div>
            <h3>Quality Hotels</h3>
            <p>
              Find comfortable hotels with
              suitable prices and facilities.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🎒</div>
            <h3>Travel Packages</h3>
            <p>
              Choose from different packages
              designed for your journey.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🔒</div>
            <h3>Secure Booking</h3>
            <p>
              Manage your bookings securely
              through your account.
            </p>
          </div>

        </div>

      </section>

      {/* CTA */}
      <section className="home-cta">

        <h2>Ready To Start Your Journey?</h2>

        <p>
          Explore destinations and plan your next trip.
        </p>

        <Link to="/destinations">
          Start Exploring
        </Link>

      </section>

    </div>
  );
}

export default Home;