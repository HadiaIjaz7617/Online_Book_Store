// src/pages/ServicesPage.jsx
import React from 'react';
import '../style/ServicesPage.css';
import { FaBook, FaShippingFast, FaGift, FaHeadset } from 'react-icons/fa';

const ServicesPage = () => {
  const services = [
    {
      icon: <FaBook />,
      title: 'Book Recommendations',
      description: 'Get personalized book suggestions based on your reading history and interests.',
    },
    {
      icon: <FaShippingFast />,
      title: 'Free Shipping',
      description: 'Enjoy free nationwide delivery on all orders above Rs. 1000.',
    },
    {
      icon: <FaGift />,
      title: 'Gift Wrapping',
      description: 'Send books as gifts with beautiful wrapping and a custom note.',
    },
    {
      icon: <FaHeadset />,
      title: 'Customer Support',
      description: 'We’re here to help you 24/7 with any queries or order issues.',
    },
  ];

  return (
    <div className="services-container">
      <h1 className="services-heading">Our Services</h1>
      <div className="services-grid">
        {services.map((service, idx) => (
          <div className="service-card" key={idx}>
            <div className="service-icon">{service.icon}</div>
            <h3 className="service-title">{service.title}</h3>
            <p className="service-description">{service.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ServicesPage;