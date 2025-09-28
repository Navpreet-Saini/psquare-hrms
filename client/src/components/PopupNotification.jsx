import React from "react";
import "../styles/PopupNotification.css";


const PopupNotification = ({ message, description, icon, onClose }) => (
  <div className="download-popup">
    <div className="popup-left-bar"></div>
    <div className="popup-icon">{icon}</div>
    <div>
      <div className="popup-title">{message}</div>
      <div className="popup-desc">{description}</div>
    </div>
    <button className="popup-close" onClick={onClose}>×</button>
  </div>
);

export default PopupNotification;
