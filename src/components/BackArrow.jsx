// src/components/BackArrow.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaArrowLeft } from 'react-icons/fa';
import '../style/BackArrow.css'; 

const BackArrow = () => {
  const navigate = useNavigate();

  return (
    <button className="back-arrow-btn" onClick={() => navigate(-1)}>
      <FaArrowLeft />
    </button>
  );
};

export default BackArrow;
