import { Link } from "react-router-dom";
import "./Destinations.css";

const destinations = [
  {
    name: "Goa",
    location: "India",
    description: "Beautiful beaches, nightlife and relaxing resorts.",
    budget: "₹15,000"
  },
  {
    name: "Manali",
    location: "Himachal Pradesh",
    description: "Mountains, snow and beautiful natural landscapes.",
    budget: "₹18,000"
  },
  {
    name: "Jaipur",
    location: "Rajasthan",
    description: "Explore forts, palaces and rich Indian culture.",
    budget: "₹12,000"
  },
  {
    name: "Kashmir",
    location: "Jammu & Kashmir",
    description: "Beautiful valleys, lakes and mountain scenery.",
    budget: "₹25,000"
  },
  {
    name: "Kerala",
    location: "India",
    description: "Backwaters, beaches and peaceful natural beauty.",
    budget: "₹20,000"
  },
  {
    name: "Mumbai",
    location: "Maharashtra",
    description: "Explore beaches, food, shopping and city life.",
    budget: "₹10,000"
  }
];

function Destinations() {
  return (
    <div className="destinations-page">

      <section className="page-header">
        <p>EXPLORE</p>
        <h1>Popular Destinations</h1>
        <span>
          Discover amazing places for your next journey.
        </span>
      </section>

      <section className="destination-grid">

        {destinations.map((destination, index) => (
          <div className="destination-card" key={index}>

            <div className="destination-image">
              <span>{destination.name}</span>
            </div>

            <div className="destination-content">

              <p className="location">
                📍 {destination.location}
              </p>

              <h2>{destination.name}</h2>

              <p>
                {destination.description}
              </p>

              <div className="destination-bottom">

                <strong>
                  From {destination.budget}
                </strong>

                <Link to="/hotels">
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