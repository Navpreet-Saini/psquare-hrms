// src/pages/BookingPage.js
import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import '../styles/booking.css'; // Create styles for booking page
import Footer from '../components/Footer';
const bookedSeatsMock = ['A2', 'A5', 'B3', 'C1', 'D5', 'E3', 'F4', 'D3', 'D6', 'E4', 'F1'];
const seatRows = [
  ['A1', 'A2', 'A3', 'A4', 'A5', 'A6'],
  ['B1', 'B2', 'B3', 'B4', 'B5', 'B6'],
  ['C1', 'C2', 'C3', 'C4', 'C5', 'C6'],
  ['D1', 'D2', 'D3', 'D4', 'D5', 'D6'],
  ['E1', 'E2', 'E3', 'E4', 'E5', 'E6'],
  ['F1', 'F2', 'F3', 'F4', 'F5', 'F6'],
];

const BookingPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const trip = location.state?.trip;

  const [selected, setSelected] = useState([]);

  if (!trip) {
    return <div>No trip data available.</div>;
  }

  const handleSeatClick = (seat) => {
    if (bookedSeatsMock.includes(seat)) return;
    setSelected((prevSelected) =>
      prevSelected.includes(seat)
        ? prevSelected.filter((s) => s !== seat)
        : [...prevSelected, seat]
    );
  };

  const handleConfirmBooking = () => {
    navigate('/payment', { state: { trip, seats: selected } });
  };

  return (
    <>
      <Navbar />
      <div className="booking-container card">
        {/* Trip Image */}
        <img
          className="trip-image"
          src={`/images/${trip.image}`}
          alt={`${trip.from} to ${trip.to}`}
        />

        {/* Trip Details */}
<div className="trip-details-card">
  <div className="trip-details-header">Trip Details</div>
  <div className="details-flex">
    <div className="details-block">
      <div className="details-label">From</div>
      <div className="details-value">{trip.from} ({trip.from.slice(0,3).toUpperCase()})</div>
      <div className="details-label">Date</div>
      <div className="details-value">{new Date(trip.date).toLocaleDateString()}</div>
    </div>
    <div className="details-block right">
      <div className="details-label">To</div>
      <div className="details-value">{trip.to} ({trip.to.slice(0,3).toUpperCase()})</div>
      <div className="details-label">Time</div>
      <div className="details-value">{trip.time || "09:00 AM"}</div>
    </div>
  </div>
  <div className="details-fare-centered">
    <div className="details-fare-label">Fare per seat</div>
    <div className="details-fare-price">${trip.price}.00</div>
  </div>
</div>



        {/* Seat Selection */}
        <div className="seat-selection">
  <h3>Select Your Seat</h3>
  <div className="seat-map">
    <div className="cabin-label">Deluxe Cabin</div>
    {seatRows.map((row, idx) => (
      <div key={idx} className="seat-row">
        {row.map((seat) => (
          <div
            key={seat}
            className={
              bookedSeatsMock.includes(seat)
                ? "seat booked"
                : selected.includes(seat)
                ? "seat selected"
                : "seat available"
            }
            onClick={() => handleSeatClick(seat)}
          >
            {seat}
          </div>
        ))}
      </div>
    ))}
    <div className="seat-legend">
      <span className="seat available legend"></span> Available
      <span className="seat booked legend"></span> Booked
      <span className="seat selected legend"></span> Selected
    </div>
  </div>
</div>


        {/* Selected Seats Display */}
        <div className="selected-seats">
          <b>Selected Seats: </b>
          {selected.length > 0 ? selected.join(', ') : 'None'}
        </div>

        {/* Confirm Booking Button */}
        <button
          className="confirm-booking-btn"
          disabled={selected.length === 0}
          onClick={handleConfirmBooking}
        >
          Confirm Booking
        </button>
      </div>
       <Footer />
    </>
  );
};

export default BookingPage;
