// HeroSection.jsx
import React, { useState, useEffect } from 'react';
import '../style/Hero.css';
import { useNavigate } from 'react-router-dom';

import hero1 from '../images/hero1.png';
import hero2 from '../images/hero2.png';
import hero3 from '../images/hero3.png';
import hero4 from '../images/hero4.png';
import hero5 from '../images/hero5.png';
import hero6 from '../images/hero6.png';
import hero7 from '../images/hero7.png';

const images = [hero1, hero2, hero3, hero4, hero5, hero6, hero7];

function HeroSection({ scrollToCategories }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="hero-container">
      <div className="hero-left">
        <img src={images[currentIndex]} alt="Slideshow" className="fade-in" />
      </div>
      <div className="hero-right">
        <h1>Choose your brain food</h1>
        <p>History/Fiction/Urdu/Fantasy/RomCom</p>
        <p>
          At Elowyn, we believe every story finds its reader. Whether you're into thrilling adventures,
          timeless classics, or inspiring biographies — our shelves are filled with something for every kind of book lover.
          Discover your next favorite book today.
        </p>
        <button className="hero-btn" onClick={scrollToCategories}>
          Browse Books
        </button>
      </div>
    </section>
  );
}

export default HeroSection;
