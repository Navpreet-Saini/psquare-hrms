import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PopupNotification from "../components/PopupNotification";
import { downloadTicketPDF } from "../utils/pdfUtils";
import "../styles/booking.css";

const BookingConfirm = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { trip, seats, totalFare, bookingId = "TXN789456" } = location.state || {};
  const [showPopup, setShowPopup] = useState(false);

  // Fallback values
  const fromCode = trip?.fromCode || "LAX";
  const fromCity = trip?.fromCity || "New York";
  const toCode = trip?.toCode || "SFO";
  const toCity = trip?.toCity || "Boston";
  const departTime = trip?.departTime || "09:30 AM";
  const arriveTime = trip?.arriveTime || "12:00 PM";
  const duration = trip?.duration || "2h 30min";
  const date = trip?.date || "October 26, 2024";
  const fare = totalFare ? `$${totalFare}.00` : "$96.00";

  // Download handler
  const handleDownload = () => {
    downloadTicketPDF({
      bookingId,
      from: fromCity,
      to: toCity,
      date,
      time: departTime,
      seats: seats?.join(", "),
      fare,
    });
    setShowPopup(true);
    setTimeout(() => setShowPopup(false), 3500);
  };

  // View ticket handler
  const handleViewTicket = () => {
    navigate("/view-ticket", { state: { trip, seats, totalFare, bookingId } });
  };

  return (
    <>
      <Navbar />
      {showPopup && (
        <PopupNotification
          icon="⬇️"
          message="Downloaded"
          description="The ticket has been Downloaded"
          onClose={() => setShowPopup(false)}
        />
      )}
      <div className="ticket-bg">
        <img src="/images/tick.jpg" alt="Confirmed" className="ticket-tick-img" />
        <h1 className="ticket-confirmed-title">Booking Confirmed!</h1>
        <div className="ticket-confirmed-desc">Your trip is successfully booked. Enjoy your journey!</div>
        <div className="ticket-card-modern">
          <div className="ticket-card-bar">
            <div className="ticket-card-text">
              <span className="ticket-card-title">Flight Ticket</span><br />
              <span className="ticket-card-id">{`Booking ID: #${bookingId}`}</span>

            </div>
            <div className="ticket-card-plane">✈️</div>
          </div>
          <div className="ticket-row airports">
            <div className="ticket-col">
              <div className="ticket-airport-code">{fromCode}</div>
              <div className="ticket-airport-city">{fromCity}</div>
              <div className="ticket-airport-time">{departTime}</div>
            </div>
            <div className="ticket-col mid">
              <div className="ticket-mid-row">
                <span className="ticket-mid-line" />
                <span className="ticket-mid-plane">✈️</span>
                <span className="ticket-mid-line" />
              </div>
              <div className="ticket-mid-duration">{duration}</div>
            </div>
            <div className="ticket-col">
              <div className="ticket-airport-code">{toCode}</div>
              <div className="ticket-airport-city">{toCity}</div>
              <div className="ticket-airport-time">{arriveTime}</div>
            </div>
          </div>
          <div className="ticket-row dateseats">
            <div className="ticket-box">
              <div className="ticket-box-label">Date</div>
              <div className="ticket-box-value">{date}</div>
            </div>
            <div className="ticket-box">
              <div className="ticket-box-label">Seats</div>
              <div className="ticket-box-value">{seats?.join(", ") || "E5"}</div>
            </div>
          </div>
          <div className="ticket-row ticket-paid-row">
            <span className="ticket-paid-label">Total Fare Paid</span>
            <span className="ticket-paid-value">{fare}</span>
          </div>
          <div style={{ textAlign: "center" }}>
            <img
              className="ticket-qr-img"
              src="https://api.qrserver.com/v1/create-qr-code/?size=140x140&data=boardingpass"
              alt="QR"
            />
            <div className="ticket-qr-caption">Scan this QR code at the boarding gate</div>
          </div>
          <div className="ticket-btns-flex">
            <button className="ticket-btn ticket-btn-blue" onClick={handleDownload}>
              <span role="img" aria-label="download">⬇️</span> Download Ticket
            </button>
            <button className="ticket-btn ticket-btn-outline" onClick={handleViewTicket}>
              View Ticket
            </button>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default BookingConfirm;
