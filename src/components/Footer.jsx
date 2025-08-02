// src/pages/Footer.jsx
import React from 'react';
import '../style/footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-column">
          <h4>About Us</h4>
          <p>
            Elowyn is a cozy online bookstore where stories come alive.
            We bring you a curated collection of books for every reader —
            from timeless classics to modern bestsellers.
          </p>
        </div>
        <div className="footer-column">
          <h4>Categories</h4>
          <ul>
            <li>Fiction</li>
            <li>Non-fiction</li>
            <li>Children's Books</li>
            <li>Best Sellers</li>
            <li>New Arrivals</li>
          </ul>
        </div>
        <div className="footer-column">
          <h4>Quick Links</h4>
          <ul>
            <li>Contact Us</li>
            <li>Order Tracking</li>
            <li>Privacy Policy</li>
            <li>Terms & Conditions</li>
          </ul>
        </div>
        <div className="footer-column newsletter">
          <h4>Subscribe to our newsletter!</h4>
          <input type="email" placeholder="Enter your email" />
          <button>Submit</button>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2025 Elowyn Bookstore. All rights reserved.</p>
      </div>
    </footer>
  );
}
