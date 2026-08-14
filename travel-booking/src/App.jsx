import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar/Navbar.jsx";
import Footer from "./components/Footer/Footer.jsx";

import Home from "./Pages/Home/Home.jsx";
import Destinations from "./Pages/Destinations/Destinations.jsx";
import Hotels from "./Pages/Hotels/Hotels.jsx";
import Packages from "./Pages/Packages/Packages.jsx";
import Login from "./Pages/Login/Login.jsx";
import Register from "./Pages/Register/Register.jsx";
import Contact from "./Pages/Contact/Contact.jsx";

import "./App.css";

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <main>
        <Routes>

          <Route path="/" element={<Home />} />

          <Route
            path="/destinations"
            element={<Destinations />}
          />

          <Route
            path="/hotels"
            element={<Hotels />}
          />

          <Route
            path="/packages"
            element={<Packages />}
          />

          <Route
            path="/login"
            element={<Login />}
          />

          <Route
            path="/register"
            element={<Register />}
          />

          <Route
            path="/contact"
            element={<Contact />}
          />

        </Routes>
      </main>

      <Footer />

    </BrowserRouter>
  );
}

export default App;