import { Link } from "react-router-dom";
import "./Destinations.css";

import goaImage from "./goa.jpeg";
import manaliImage from "./Manali.jpeg";
import rajasthanImage from "./rajasthan.jpg";
import kashmirImage from "./Kashmir.jpeg";
import keralaImage from "./kerala.jpeg";
import mumbaiImage from "./mumbai.jpeg";

const destinations = [
  {
    id: 1,
    name: "Goa",
    location: "India",
    image: goaImage,
    description:
      "Beautiful beaches, nightlife and relaxing resorts.",
    budget: "₹15,000",
  },
  {
    id: 2,
    name: "Manali",
    location: "Himachal Pradesh",
    image: manaliImage,
    description:
      "Mountains, snow and beautiful natural landscapes.",
    budget: "₹18,000",
  },
  {
    id: 3,
    name: "Jaipur",
    location: "Rajasthan",
    image: rajasthanImage,
    description:
      "Explore forts, palaces and rich Indian culture.",
    budget: "₹12,000",
  },
  {
    id: 4,
    name: "Kashmir",
    location: "Jammu & Kashmir",
    image: kashmirImage,
    description:
      "Beautiful valleys, lakes and mountain scenery.",
    budget: "₹25,000",
  },
  {
    id: 5,
    name: "Kerala",
    location: "India",
    image: keralaImage,
    description:
      "Backwaters, beaches and peaceful natural beauty.",
    budget: "₹20,000",
  },
  {
    id: 6,
    name: "Mumbai",
    location: "Maharashtra",
    image: mumbaiImage,
    description:
      "Explore beaches, food, shopping and city life.",
    budget: "₹10,000",
  },
];

function Destinations() {
  return (
    <div className="destinations-page">

      {/* Page Header */}
      <section className="page-header">
        <p>EXPLORE</p>

        <h1>Popular Destinations</h1>

        <span>
          Discover amazing places for your next journey.
        </span>
      </section>

      {/* Destination Cards */}
      <section className="destination-grid">

        {destinations.map((destination) => (
          <div
            className="destination-card"
            key={destination.id}
          >

            {/* Destination Image */}
            <div className="destination-image">

              <img
                src={destination.image}
                alt={destination.name}
              />

              <span className="image-title">
                {destination.name}
              </span>

            </div>

            {/* Destination Information */}
            <div className="destination-content">

              <p className="location">
                📍 {destination.location}
              </p>

              <h2>
                {destination.name}
              </h2>

              <p className="description">
                {destination.description}
              </p>

              {/* Price and Explore */}
              <div className="destination-bottom">

                <strong>
                  From {destination.budget}
                </strong>

                <Link
                  to={`/hotels?destination=${encodeURIComponent(
                    destination.name
                  )}`}
                  className="explore-btn"
                >
                  Explore
                </Link>

              </div>

            </div>

          </div>
        ))}

      </section>

    </div>
  );
}

export default Destinations;