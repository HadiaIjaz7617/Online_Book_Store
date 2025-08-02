// src/pages/ContactPage.jsx
import React from 'react';
import '../style/ContactPage.css';

const ContactPage = () => {
  return (
    <div className="contact-container">
      <h1>Contact Us</h1>
      <p>We would love to hear from you! Fill out the form below to get in touch.</p>
      
      <form className="contact-form">
        <label>
          Name:
          <input type="text" placeholder="Your Name" required />
        </label>

        <label>
          Email:
          <input type="email" placeholder="Your Email" required />
        </label>

        <label>
          Message:
          <textarea placeholder="Type your message..." required />
        </label>

        <button type="submit">Send Message</button>
      </form>
    </div>
  );
};

export default ContactPage;