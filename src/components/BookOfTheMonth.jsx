import React, { useContext } from 'react';
import '../style/BookOfTheMonth.css';
import { FaStar, FaShoppingCart } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom'; 
import { CartContext } from '../Context/CartContext'; // ✅ Import context
import swal from 'sweetalert'; // <-- import SweetAlert

import mainBook from '../images/bismil.jpg';
import page1 from '../images/bismil_1.PNG';
import page2 from '../images/bismil_2.PNG';
import page3 from '../images/bismil_3.PNG';
import page4 from '../images/bismil_4.PNG';
import coverImg from '../images/coverbismil.png';

const BookOfTheMonth = () => {
  const navigate = useNavigate(); 
  const { addToCart } = useContext(CartContext); // ✅ useContext here

  const book = {
    id: 101,
    title: 'Bismil',
    price: 2200,
    image: mainBook,
    quantity: 1
  };

  return (
    <section className="book-of-month-container">
      {/* Left Side Box */}
      <div className="botm-intro-box">
        <h2>Book Of The Month</h2>
        <img src={coverImg} alt="Book Visual" className="botm-3dbook" />
      </div>

      {/* Middle: Book Preview */}
      <div className="botm-preview-box">
        <div className="preview-pages">
          <img src={page1} alt="Page 1" />
          <img src={page2} alt="Page 2" />
          <img src={page3} alt="Page 3" />
          <img src={page4} alt="Page 4" />
        </div>
        <div className="main-cover">
          <img src={mainBook} alt="Featured Book" />
        </div>
      </div>

      {/* Right Info Box */}
      <div className="botm-details-box">
        <h3>{book.title}</h3>
        <div className="stars">
          {[...Array(5)].map((_, i) => (
            <FaStar key={i} className="star-icon" />
          ))}
        </div>
        <div className="price-section">
          <div><strong>Hardcover:</strong> <span>Rs.{book.price}</span></div>
          <div className="other-prices">
            <p>Paperback: Rs.1900</p>
            <p>Large Print: Rs.2000</p>
          </div>
        </div>
        <div className="btn-group">
          <button className="add-to-cart" onClick={() => addToCart(book)}>
            <FaShoppingCart /> Add to Cart
          </button>
          <button className="buy-now" onClick={() => navigate('/buy-bismil')}>
            Buy Now
          </button>
        </div>
      </div>
    </section>
  );
};

export default BookOfTheMonth;
