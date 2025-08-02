import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import '../style/BuyNowPage.css';

const CheckToProceed = () => {
  const { state } = useLocation();
  const { book } = state || {};
  const navigate = useNavigate();


  const [selectedFormat, setSelectedFormat] = useState('hardcover');

  if (!book) return <p>No book selected for purchase.</p>;

  const getPrice = () => {
    return book.price[selectedFormat];
  };

  return (
    <div className="buy-now-container">
      <img src={book.image} alt={book.title} className="buy-now-image" />

      <div className="buy-now-details">
        <h2>{book.title}</h2>
        <p>by {book.author}</p>
        <p className="buy-now-price">Price: Rs {getPrice()} ({selectedFormat.charAt(0).toUpperCase() + selectedFormat.slice(1)})</p>

        <label>Select format:</label>
        <select value={selectedFormat} onChange={(e) => setSelectedFormat(e.target.value)}>
          <option value="hardcover">Hardcover - Rs {book.price.hardcover}</option>
          <option value="paperback">Paperback - Rs {book.price.paperback}</option>
          <option value="largeprint">Large Print - Rs {book.price.largeprint}</option>
        </select>

       <button
  className="confirm-btn"
  onClick={() =>
    navigate('/confirm-purchase', {
      state: { book, format: selectedFormat },
    })
  }
>
  Confirm Purchase
</button>

      </div>
    </div>
  );
};

export default CheckToProceed;
