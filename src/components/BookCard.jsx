import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaShoppingCart } from 'react-icons/fa';
import { CartContext } from '../Context/CartContext';
import '../style/BookCard.css';

const BookCard = ({ book }) => {
  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();

  const handleBuyNow = () => {
    navigate('/buy-now', { state: { book } });
  };

  const hardcoverPrice = book?.price?.hardcover || 'N/A';

  return (
    <div className="book-card">
      <img src={book.image} alt={book.title} className="book-image" />

      <div className="book-info">
        <h4 className="book-title">{book.title || 'Untitled Book'}</h4>
        <p className="book-author">{book.author || 'Unknown Author'}</p>
        <p className="book-price"> {hardcoverPrice}</p>

        <div className="book-buttons">
          <button
            className="add-to-cart"
            onClick={() => addToCart({ ...book, quantity: 1 })}
          >
            <FaShoppingCart /> Add to Cart
          </button>

          <button className="buy-now" onClick={handleBuyNow}>
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookCard;
