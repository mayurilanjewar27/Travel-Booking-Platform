import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <header className="navbar">

      <div className="navbar-container">

        <Link to="/" className="logo">
          Travel<span>Book</span>
        </Link>

        <nav className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/destinations">Destinations</Link>
          <Link to="/hotels">Hotels</Link>
          <Link to="/packages">Packages</Link>
          <Link to="/contact">Contact</Link>
        </nav>

        <div className="auth-buttons">
          <Link to="/login" className="login-btn">
            Login
          </Link>

          <Link to="/register" className="register-btn">
            Register
          </Link>
        </div>

      </div>

    </header>
  );
}

export default Navbar;