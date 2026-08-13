import { Link } from "react-router-dom";
import "./Hotels.css";

const hotels = [
  {
    name: "Goa Beach Resort",
    location: "Goa",
    price: "₹3,000",
    rating: "5.0",
    facilities: "Wi-Fi • Pool • Parking"
  },
  {
    name: "Mountain View Hotel",
    location: "Manali",
    price: "₹2,500",
    rating: "4.8",
    facilities: "Wi-Fi • AC • Restaurant"
  },
  {
    name: "Royal Palace Hotel",
    location: "Jaipur",
    price: "₹2,800",
    rating: "4.7",
    facilities: "Wi-Fi • Pool • Restaurant"
  },
  {
    name: "Kashmir Valley Resort",
    location: "Kashmir",
    price: "₹4,000",
    rating: "4.9",
    facilities: "Wi-Fi • Parking • Room Service"
  }
];

function Hotels() {
  return (
    <div className="hotels-page">

      <section className="page-header">
        <p>STAY COMFORTABLY</p>
        <h1>Find Your Hotel</h1>
        <span>
          Choose a comfortable place for your journey.
        </span>
      </section>

      <section className="hotel-grid">

        {hotels.map((hotel, index) => (
          <div className="hotel-card" key={index}>

            <div className="hotel-image">
              <span>Hotel</span>
            </div>

            <div className="hotel-content">

              <div className="hotel-rating">
                ⭐ {hotel.rating}
              </div>

              <h2>{hotel.name}</h2>

              <p className="hotel-location">
                📍 {hotel.location}
              </p>

              <p className="facilities">
                {hotel.facilities}
              </p>

              <div className="hotel-footer">

                <div>
                  <strong>{hotel.price}</strong>
                  <small> / night</small>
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

export default Hotels;