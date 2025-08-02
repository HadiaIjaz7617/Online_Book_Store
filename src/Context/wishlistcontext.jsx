// src/Context/WishlistContext.js
import React, { createContext, useState } from 'react';


export const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  const [wishlistItems, setWishlistItems] = useState([]);

  const addToWishlist = (book) => {
    const exists = wishlistItems.find((item) => item.id === book.id);
    if (!exists) {
      setWishlistItems([...wishlistItems, book]);
    }
  };

  const removeFromWishlist = (id) => {
    setWishlistItems(wishlistItems.filter((item) => item.id !== id));
  };

  return (
    <WishlistContext.Provider value={{ wishlistItems, addToWishlist, removeFromWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
};
