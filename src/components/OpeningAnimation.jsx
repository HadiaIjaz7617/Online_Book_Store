import React from 'react';
import '../assets/styles/opening.css';

const OpeningAnimation = ({ onOpen }) => {
  return (
    <div className="opening-container">
      <div className="book-door" onClick={onOpen}>
        <span className="click-hint">Click to Enter</span>
      </div>
    </div>
  );
};

export default OpeningAnimation;
