import React from 'react';
import './footer.css';
import { FaFacebookF, FaLinkedinIn, FaInstagram, FaTwitter } from 'react-icons/fa';

const Footer = () => (
  <footer className="footer">
    <div className="footer-main">
      <div className="footer-columns">
        <div>
          <h4>Company</h4>
          <div>About Us</div>
          <div>Careers</div>
          <div>Contact</div>
        </div>
        <div>
          <h4>Resources</h4>
          <div>Help Center</div>
          <div>Safety</div>
          <div>Guidelines</div>
        </div>
        <div>
          <h4>Legal</h4>
          <div>Privacy Policy</div>
          <div>Terms of Service</div>
        </div>
      </div>
      <div className="footer-social">
        <FaFacebookF className="footer-icon" title="Facebook" />
        <FaLinkedinIn className="footer-icon" title="LinkedIn" />
        <FaInstagram className="footer-icon" title="Instagram" />
        <FaTwitter className="footer-icon" title="Twitter" />
      </div>
    </div>
    <div className="footer-bar">
      © 2024 TravelPro. All rights reserved.
    </div>
  </footer>
);

export default Footer;
