import React, { useContext } from 'react';
import { WishlistContext } from '../Context/wishlistcontext';
import '../style/Wishlist.css';

const WishlistPage = () => {
  const { wishlistItems, removeFromWishlist } = useContext(WishlistContext);

  return (
    <div className="wishlist-page">
      <h2 className="wishlist-title">My Wishlist</h2>
      {wishlistItems.length > 0 ? (
        <div className="wishlist-grid">
          {wishlistItems.map((book) => (
            <div className="wishlist-card" key={book.id}>
              <img src={book.image} alt={book.title} className="wishlist-image" />
              <div className="wishlist-details">
                <h4>{book.title}</h4>
                <p>Rs. {book.price}</p>
                <button
                  className="wishlist-remove"
                  onClick={() => removeFromWishlist(book.id)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="wishlist-empty">Your wishlist is currently empty.</p>
      )}
    </div>
  );
};

export default WishlistPage;
