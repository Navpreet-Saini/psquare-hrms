import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/viewticket.css";
import { jsPDF } from "jspdf";
const ViewTicket = () => {
  const location = useLocation();
  const ticketData = location.state || {};

  const {
    bookingId = "HSI5344",
    from = "CHD",
    to = "HYD",
    date = "SEPT 27, 2025",
    time = "10:30 AM",
    fare = 66,
    passenger = "Navpreet",
    gate = "Z87",
    seat = "12",
  } = ticketData;

  const [showPopup, setShowPopup] = useState(false);

  const handleDownload = () => {
  const doc = new jsPDF();
  
  // Example Ticket Content
  doc.setFontSize(22);
  doc.text("Boarding Pass", 20, 20);
  doc.setFontSize(18);
  doc.text(`Passenger: ${passenger}`, 20, 40);
  doc.text(`Flight EK ABC12345`, 20, 50);
  doc.text(`From: ${from} - To: ${to}`, 20, 60);
  doc.text(`Date: ${date}`, 20, 70);
  doc.text(`Time: ${time}`, 20, 80);
  doc.text(`Gate: ${gate}`, 20, 90);
  doc.text(`Seat: ${seat}`, 20, 100);
  
  doc.save("ticket.pdf");

  // Show popup
  setShowPopup(true);
  setTimeout(() => setShowPopup(false), 3500);
};
  return (
    <>
      <Navbar />
      {showPopup && (
        <div className="download-popup">
          <div className="popup-left-bar"></div>
          <div className="popup-icon">⬇️</div>
          <div>
            <div className="popup-title">Downloaded</div>
            <div className="popup-desc">The ticket has been Downloaded</div>
          </div>
          <button className="popup-close" onClick={() => setShowPopup(false)}>×</button>
        </div>
      )}

      <main className="ticket-main-container">
  {/* Header Info */}
  <div className="flight-info-header">
    <div>
      <div className="flight-title">AIR INDIA 001</div>
      <div className="flight-location">
        <span role="img" aria-label="location">📍</span>
        CHD---HYD
      </div>
    </div>
    <div className="flight-header-actions">
      <div className="flight-price">${fare}</div>
      <button className="flight-download-btn" onClick={handleDownload}>Download</button>
    </div>
  </div>
  
  {/* Ticket Flex Card Row */}
  <div className="ticket-row">
    {/* Left Column: Flight Times */}
    <div className="ticket-left-col">
      <div className="ticket-large">{time}</div>
      <div className="ticket-small">{from}</div>
      <div style={{height: 24}}></div>
      <div className="ticket-large">12:00 pm</div>
      <div className="ticket-small">{to}</div>
    </div>
        
    {/* Center Card */}
    <div className="ticket-center-col">
      <div className="passenger-row">
       <img src="/images/profilelogo.png" alt="rvatar" className="passenger-avatar" />

        <span>
          <span className="passenger-name">{passenger}</span><br/>
          <span className="boarding-pass-id">Boarding Pass N°123</span>
        </span>
        <span className="passenger-class">Business Class</span>
      </div>
      <div className="ticket-details-row">
        <div className="ticket-detail-block">
          <div className="ticket-detail-title">Date</div>
          <div className="ticket-detail-value">{date}</div>
        </div>
        <div className="ticket-detail-block">
          <div className="ticket-detail-title">Flight time</div>
          <div className="ticket-detail-value">12:00</div>
        </div>
        <div className="ticket-detail-block">
          <div className="ticket-detail-title">Gate</div>
          <div className="ticket-detail-value">{gate}</div>
        </div>
        <div className="ticket-detail-block">
          <div className="ticket-detail-title">Seat</div>
          <div className="ticket-detail-value">{seat}</div>
        </div>
      </div>
      <div className="ticket-ek-row">
        <span className="ticket-ek-code">EK</span>
        <span className="ticket-ek-value">ABC12345</span>
      </div>
      <img src="/images/barcode.png" alt="barcode" className="ticket-barcode-img" />
    </div>
    
    {/* Right Column: Route Map */}
    <div className="ticket-right-col">
      <img src="/images/routelogo.png" alt="route" className="ticket-route-img" />
    </div>
  </div>
  
  {/* Only below the main card: Terms & Conditions (unstyled) */}
  <h3 style={{marginTop: '40px'}}>Terms and Conditions</h3>
  <h4>Payments</h4>
  <ul>
    <li>If you are purchasing your ticket using a debit or credit card via the Website, we will process these payments via the automated secure common payment gateway which will be subject to fraud screening purposes.</li>
    <li>If you do not supply the correct card billing address and/or cardholder information, your booking will not be confirmed and the overall cost may increase. We reserve the right to cancel your booking if payment is declined for any reason or if you have supplied incorrect card information. If we become aware of, or is notified of, any fraud or illegal activity associated with the payment for the booking, the booking will be cancelled and you will be liable for all costs and expenses arising from such cancellation, without prejudice to any action that may be taken against us.</li>
    <li>Argo may require the card holder to provide additional payment verification upon request by either submitting an online form or visiting the nearest Argo office, or at the airport at the time of check-in. Argo reserves the right to deny boarding or to collect a guarantee payment (in cash or from another credit card) if the card originally used for the purchase cannot be presented by the cardholder at check-in or when collecting the tickets, or in the case the original payment has been withheld or disputed by the card issuing bank. Credit card details are held in a secured environment and transferred through an internationally accepted system.</li>
  </ul>
  <h4>Contact Us</h4>
  <div>
    If you have any questions about our Website or our Terms of Use, please contact:<br />
    Air india Group<br />
    Jane Tower<br />
    FAX - 00292<br />
    Delhi<br />
    Further contact details can be found at flight.com
  </div>
</main>

      <Footer />
    </>
  );
};

export default ViewTicket;
