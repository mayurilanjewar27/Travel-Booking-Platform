import { Link } from "react-router-dom";
import "./Register.css";

function Register() {
  return (
    <div className="auth-page">

      <div className="auth-card">

        <h1>Create Account</h1>

        <p>
          Create your TravelBook account.
        </p>

        <form>

          <label>Full Name</label>

          <input
            type="text"
            placeholder="Enter your name"
          />

          <label>Email</label>

          <input
            type="email"
            placeholder="Enter your email"
          />

          <label>Phone</label>

          <input
            type="tel"
            placeholder="Enter phone number"
          />

          <label>Password</label>

          <input
            type="password"
            placeholder="Create password"
          />

          <button type="submit">
            Register
          </button>

        </form>

        <p className="auth-bottom">
          Already have an account?
          <Link to="/login"> Login</Link>
        </p>

      </div>

    </div>
  );
}

export default Register;