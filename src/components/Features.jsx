import React from 'react';
import '../style/Features.css';
import { FaTruck, FaLock, FaStar, FaUndo } from 'react-icons/fa';

const features = [
  { icon: <FaTruck />, title: 'Quick Delivery', desc: 'Fast and reliable delivery system' },
  { icon: <FaLock />, title: 'Secure Payment', desc: 'Your transactions are safe' },
  { icon: <FaStar />, title: 'Best Quality', desc: 'Top-rated books and service' },
  { icon: <FaUndo />, title: 'Return Guarantee', desc: 'Easy and free returns' },
];

const Features = () => {
  return (
    <section className="features-section">
      {features.map((f, index) => (
        <div className="feature-box-horizontal" key={index}>
          <div className="icon-container">
            {f.icon}
          </div>
          <div className="feature-text-side">
            <h4>{f.title}</h4>
            <p>{f.desc}</p>
          </div>
        </div>
      ))}
    </section>
  );
};

export default Features;