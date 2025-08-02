import React, { useContext, useState, useEffect } from 'react';
import { FaHeart, FaShoppingCart, FaUser, FaSearch } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { CartContext } from '../Context/CartContext'; // ✅

import logo from '../images/logo.png';
import '../style/Header.css';

const Header = () => {
  const { cartItems } = useContext(CartContext); // ✅ get cart

  const [userName, setUserName] = useState('');
  useEffect(() => {
    const storedName = localStorage.getItem('userName');
    setUserName(storedName);
  }, []);

  return (
    <header className="header">
      <div className="header-left">
        <img src={logo} alt="BookShelf Logo" />
        Elowyn
      </div>

      <div className="header-search">
        <input type="text" placeholder="Search books..." />
        <FaSearch className="search-icon" />
      </div>

      <nav className="header-nav">
  <Link to="/">Home Page</Link>

   <Link to="/services">Services</Link>
    <Link to="/contact">Contact</Link>
<Link to="/all-blogs">Blog</Link> 



</nav>


      <div className="header-right">
        {/* ✅ Heart icon linked to wishlist */}
        <Link to="/wishlist">
          <FaHeart title="Wishlist" />
        </Link>

        <Link to="/cart" className="cart-icon">
          <FaShoppingCart title="Cart" />
          {cartItems.length > 0 && (
            <span className="cart-count">{cartItems.length}</span>
          )}
        </Link>

        <div className="account-text">
          {userName && (
            <span className="welcome-text">
              Ho {userName}, welcome to Elowyn. Enjoy your shopping!
            </span>
          )}
          <Link to="/account">
            <FaUser title="My Account" />
            {userName && <span className="username">{userName}</span>} {/* 👈 Show name */}
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
