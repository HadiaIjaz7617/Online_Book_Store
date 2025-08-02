import React, { useContext } from 'react';
import { CartContext } from '../Context/CartContext';
import '../style/AddToCart.css'; // ✅ CSS for styling
import BackArrow from './BackArrow';

const CartPage = () => {
  const { cartItems } = useContext(CartContext);

  // ✅ Utility function to extract numeric value from price string like "Rs 700"
  const getNumericPrice = (priceString) => {
    if (!priceString) return 0;
    return parseInt(priceString.replace(/Rs\s*/i, ""));
  };

  // ✅ Total calculation using clean numeric price
  const calculateTotal = () => {
    return cartItems.reduce(
      (total, item) =>
        total + getNumericPrice(item.price?.hardcover) * (item.quantity || 1),
      0
    );
  };

  return (
    <div className="cart-page">
      <BackArrow />
      <h2>Your Cart</h2>

      {cartItems.length === 0 ? (
        <p className="empty-msg">Your cart is empty.</p>
      ) : (
        <>
          <div className="cart-items-container">
            {cartItems.map((item, i) => (
              <div key={i} className="cart-item">
                <img src={item.image} alt={item.title} className="cart-img" />
                <div className="cart-details">
                  <h4>{item.title}</h4>
                  <p><strong>Type:</strong> {item.type || "Hardcover"}</p>
                  <p><strong>Price:</strong> Rs.{getNumericPrice(item.price?.hardcover)}</p>
                  <p><strong>Quantity:</strong> {item.quantity || 1}</p>
                  <p>
                    <strong>Subtotal:</strong> Rs.
                    {getNumericPrice(item.price?.hardcover) * (item.quantity || 1)}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-total">
            <h3>Total: Rs.{calculateTotal()}</h3>
            <button className="checkout-btn">Proceed to Checkout</button>
          </div>
        </>
      )}
    </div>
  );
};

export default CartPage;
