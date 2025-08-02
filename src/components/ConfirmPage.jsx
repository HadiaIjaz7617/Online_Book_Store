import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Swal from 'sweetalert'; // ✅ SweetAlert import
import '../style/ConfirmPurchase.css'; // ✅ Your CSS file

const ConfirmPurchase = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const { book, format } = state || {};

  useEffect(() => {
    // ✅ Trigger SweetAlert on mount
    Swal({
      title: "Order Confirmed!",
      text: "Thank you for your purchase. Your order has been successfully placed.",
      icon: "success",
      button: "OK",
    });
  }, []);

  if (!book) {
    return <div>No purchase data available.</div>;
  }

  const getSelectedPrice = () => {
    switch (format) {
      case 'hardcover':
        return book.price.hardcover;
      case 'paperback':
        return book.price.paperback;
      case 'largeprint':
        return book.price.largeprint;
      default:
        return book.price.hardcover;
    }
  };

  return (
    <div className="confirm-page">
      <h2>Purchase Confirmed!</h2>
      <div className="purchase-details">
        <img src={book.image} alt={book.title} className="confirm-image" />
        <div>
          <h3>{book.title}</h3>
          <p>by {book.author}</p>
          <p><strong>Format:</strong> {format}</p>
          <p><strong>Price:</strong> Rs {getSelectedPrice()}</p>
        </div>
      </div>

      <button className="back-home-btn" onClick={() => navigate('/')}>
        Back to Home
      </button>
    </div>
  );
};

export default ConfirmPurchase;
