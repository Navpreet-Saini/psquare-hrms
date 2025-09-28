import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/payment.css";

const PaymentPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { trip, seats } = location.state || {};
  const [paymentType, setPaymentType] = useState("card");

  const totalFare = trip && seats ? seats.length * trip.price : 0;

  const handlePaymentComplete = () => {
    // Navigate to confirmation page with required state
    navigate("/booking-confirm", { state: { trip, seats, paymentType, totalFare } });
  };

  return (
    <>
      <Navbar />
      <div className="payment-main">
        <h2 className="checkout-title">Checkout & Payment</h2>
        <div className="payment-container">
          <div className="payment-left">
            <div className="payment-card">
              <h3>Your Information</h3>
              <div className="payment-card-desc">
                Please provide your contact details for this booking
              </div>
              <input type="text" placeholder="Your Name" className="payment-input" />
              <input type="email" placeholder="Your Email Address" className="payment-input" />
              <input type="text" placeholder="Your Phone Number" className="payment-input" />
            </div>

            <div className="payment-card" style={{ marginTop: 18 }}>
              <h3>Payment Method</h3>
              <div>
                <label className={`pay-radio${paymentType === "card" ? " checked" : ""}`}>
                  <input
                    type="radio"
                    name="paytype"
                    checked={paymentType === "card"}
                    onChange={() => setPaymentType("card")}
                  />
                  <span className="radio-custom" />
                  <span className="pay-radio-label">
                    <span role="img" aria-label="card" style={{ marginRight: 6 }}>💳</span>
                    Credit or Debit Card
                  </span>
                </label>

                <label className={`pay-radio${paymentType === "wallet" ? " checked" : ""}`}>
                  <input
                    type="radio"
                    name="paytype"
                    checked={paymentType === "wallet"}
                    onChange={() => setPaymentType("wallet")}
                  />
                  <span className="radio-custom" />
                  <span className="pay-radio-label">
                    Digital Wallet (e.g., PayPal, Apple Pay)
                  </span>
                </label>
              </div>
              <input type="text" placeholder="**** **** **** 1234" className="payment-input" />
              <input type="text" placeholder="Name" className="payment-input" />
              <div style={{ display: "flex", gap: 10 }}>
                <input type="text" placeholder="MM/YY" className="payment-input" style={{ flex: 1 }} />
                <input type="text" placeholder="***" className="payment-input" style={{ flex: 1 }} />
              </div>
            </div>
          </div>

          <div className="payment-right">
            <div className="payment-card summary-card">
              <div className="summary-image">
                <span role="img" aria-label="flight" style={{ fontSize: 36, color: "#fff" }}>✈️</span>
              </div>
              <div className="summary-list">
                <div className="summary-row">
                  <span className="summary-label">Route:</span>
                  <span className="summary-value">{trip ? `${trip.from} to ${trip.to}` : "—"}</span>
                </div>
                <div className="summary-row">
                  <span className="summary-label">Date:</span>
                  <span className="summary-value">{trip ? trip.date : "—"}</span>
                </div>
                <div className="summary-row">
                  <span className="summary-label">Time:</span>
                  <span className="summary-value">10:30 AM</span>
                </div>
                <div className="summary-row">
                  <span className="summary-label">Transport:</span>
                  <span className="summary-value">Flight</span>
                </div>
                <div className="summary-row">
                  <span className="summary-label">Seats:</span>
                  <span className="summary-value">{seats?.join(", ") || "—"}</span>
                </div>
              </div>
              <div className="summary-row total-row">
                <span style={{ fontWeight: 600 }}>Total Fare:</span>
                <span className="summary-total">USD {totalFare}.00</span>
              </div>
              <button className="pay-btn" onClick={handlePaymentComplete}>
                Complete Payment
              </button>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default PaymentPage;
