import React, { useState, useEffect } from 'react';
import Swal from 'sweetalert2';
import '../style/BuyNow.css';
import coverImg from '../images/coverbismil.png';
import { useNavigate } from 'react-router-dom';

import BackArrow from '../components/BackArrow';

const BuyNowBismil = () => {
  const navigate = useNavigate();
  const [bookType, setBookType] = useState('hardcover');
  const [price, setPrice] = useState(2200);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const loggedIn = localStorage.getItem('isLoggedIn') === 'true';
    setIsLoggedIn(loggedIn);

    if (!loggedIn) {
      Swal.fire({
        icon: 'warning',
        title: 'Login Required',
        text: 'You must login or signup before buying this product.',
        showCancelButton: true,
        confirmButtonText: 'Login',
        cancelButtonText: 'Cancel',
        confirmButtonColor: '#6a4caf'
      }).then((result) => {
        if (result.isConfirmed) {
          navigate('/login');
        } else {
          navigate('/');
        }
      });
    }
  }, [navigate]);

  const handleTypeChange = (e) => {
    const selectedType = e.target.value;
    setBookType(selectedType);

    if (selectedType === 'hardcover') setPrice(2200);
    else if (selectedType === 'paperback') setPrice(1900);
    else if (selectedType === 'largeprint') setPrice(2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    Swal.fire({
      icon: 'success',
      title: 'Order Confirmed!',
      text: `Your ${bookType} order for Rs. ${price} has been placed successfully.`,
      confirmButtonColor: '#6a4caf',
    });
  };

  return (
    <div className="buy-now-container">
         <BackArrow />
      <h2>Order Confirmation: Bismil</h2>
      <div className="book-summary">
        <img src={coverImg} alt="Bismil Cover" />
        <div className="book-info">
          <h3>Bismil</h3>
          <p><strong>Selected Type:</strong> {bookType.charAt(0).toUpperCase() + bookType.slice(1)}</p>
          <p><strong>Price:</strong> Rs. {price}</p>
        </div>
      </div>

      <form className="order-form" onSubmit={handleSubmit}>
        <label>Select Book Type:
          <select value={bookType} onChange={handleTypeChange} required>
            <option value="hardcover">Hardcover - Rs. 2200</option>
            <option value="paperback">Paperback - Rs. 1900</option>
            <option value="largeprint">Large Print - Rs. 2000</option>
          </select>
        </label>

        <label>Full Name:
          <input type="text" required />
        </label>
        <label>Delivery Address:
          <textarea required></textarea>
        </label>
        <label>Contact Number:
          <input type="tel" required />
        </label>
        <label>Select Payment Type:
          <select required>
            <option value="">--Choose--</option>
            <option value="card">Credit/Debit Card</option>
            <option value="cod">Cash on Delivery</option>
            <option value="online">Online Payment</option>
          </select>
        </label>
        <button type="submit" className="confirm-btn">Confirm Order</button>
      </form>
       
    </div>
  );
};

export default BuyNowBismil;
