import React, { useContext } from 'react';
import { TripContext } from '../contexts/TripContext'; // make sure this path is correct
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import '../styles/home.css';
import Footer from '../components/Footer';

const Home = () => {
  const { trips } = useContext(TripContext);
  const navigate = useNavigate();

  // Removed useEffect that assigns sampleTrips

  return (
    <>
      <Navbar />

      <div className="header-section">
        <h1>Find Your Next Journey</h1>
        <p>Discover available trips and book your seats with ease.</p>

        <div className="search-section">
          <input type="text" placeholder="From" className="search-input" />
          <input type="text" placeholder="To" className="search-input" />
          <input type="date" placeholder="Date" className="search-input" />
          <button className="search-button">Search Trips</button>
        </div>
      </div>

      <div className="home-container">
        <h2>Available Trips</h2>
        <p className="subheading">
          Choose from our carefully selected destinations and enjoy a comfortable journey.
        </p>

        <div className="trip-list">
          {trips.length === 0 ? (
            <p>No trips available. Please add trips from Admin.</p>
          ) : (
            trips.map((trip) => (
              <div className="trip-card" key={trip.id}>
                <div className="trip-image-container">
                  <img
  src={
    trip.image && trip.image.startsWith('data:image')
      ? trip.image
      : trip.image
        ? `/images/${trip.image}`
        : '/images/chicago.jpg' // fallback image if none provided
  }
  alt={`${trip.from} to ${trip.to}`}
/>

                  {trip.popular && <div className="badge popular">Popular</div>}
                  {trip.discount > 0 && <div className="badge discount">{trip.discount}% OFF</div>}
                </div>
                <div className="trip-info">
                  <div className="ratings">⭐ {trip.reviews} reviews</div>
                  <div className="trip-route">{trip.from} → {trip.to}</div>
                  <div className="trip-meta">
                    <span>{trip.duration}</span>
                    <span>{trip.seatsAvailable} seats available</span>
                  </div>
                  <div className="trip-date">{new Date(trip.date).toLocaleDateString()}</div>
                  <div className="trip-price">
                    <span className="current-price">${trip.price}</span>
                    {trip.oldPrice && <span className="old-price">${trip.oldPrice}</span>}
                  </div>
                  <button
                    className="book-button"
                    onClick={() => navigate(`/book/${trip.id}`, { state: { trip } })}
                  >
                    Book Now
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Home;
