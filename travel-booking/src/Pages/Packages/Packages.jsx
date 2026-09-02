import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Packages.css";
import goaImage from "./goapak.jpeg";
import manaliImage from "./manalipck.jpeg";
import kashmirImage from "./kashmirpck.jpeg";
import jaipurImage from "./jaipurpck.jpeg";

const fallbackPackages = [
  {
    name: "Goa Explorer",
    image: goaImage,
    duration: "5 Days / 4 Nights",
    price: "₹18,999",
    includes: "Hotel • Breakfast • Sightseeing"
  },
  {
    name: "Manali Adventure",
    duration: "6 Days / 5 Nights",
    image: manaliImage,
    price: "₹22,999",
    includes: "Hotel • Transport • Sightseeing"
  },
  {
    name: "Kashmir Paradise",
    duration: "7 Days / 6 Nights",
    image: kashmirImage,
    price: "₹29,999",
    includes: "Hotel • Breakfast • Transport"
  },
  {
    name: "Rajasthan Heritage",
    duration: "5 Days / 4 Nights",
    image: jaipurImage,
    price: "₹19,999",
    includes: "Hotel • Breakfast • City Tour"
  }
];

const apiUrl = import.meta.env.VITE_API_URL || "https://travel-booking-backend-4z4f.onrender.com";

function Packages() {
  const [packages, setPackages] = useState(fallbackPackages);

  useEffect(() => {
    fetch(`${apiUrl}/api/packages`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Packages request failed");
        }
        return response.json();
      })
      .then((data) => {
        if (Array.isArray(data.packages) && data.packages.length > 0) {
          setPackages(data.packages);
        }
      })
      .catch(() => {
        setPackages(fallbackPackages);
      });
  }, []);

  return (
    <div className="packages-page">

      <section className="page-header">
        <p>PLAN YOUR TRIP</p>
        <h1>Travel Packages</h1>
        <span>
          Select a package that matches your journey.
        </span>
      </section>

      <section className="package-grid">

        {packages.map((pkg, index) => (
          <div className="package-card" key={index}>

            <div className="package-top">
              <img src={pkg.image} alt={pkg.name} />
              <span>POPULAR</span>
            </div>

            <div className="package-content">

              <h2>{pkg.name}</h2>

              <p className="duration">
                📅 {pkg.duration}
              </p>

              <hr />

              <p>
                {pkg.includes}
              </p>

              <div className="package-bottom">

                <div>
                  <small>Starting from</small>
                  <strong>{pkg.price}</strong>
                </div>

                <Link to="/login">
                  Book Now
                </Link>

              </div>

            </div>

          </div>
        ))}

      </section>

    </div>
  );
}

export default Packages;