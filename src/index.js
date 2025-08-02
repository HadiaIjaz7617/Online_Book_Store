// src/main.jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { BrowserRouter } from 'react-router-dom';
import { CartProvider } from './Context/CartContext'; // ✅ Import your context provider
import { WishlistProvider } from './Context/wishlistcontext';


ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <WishlistProvider>
    <BrowserRouter>
      <CartProvider> {/* ✅ Wrap App with context provider */}
        <App />
      </CartProvider>
    </BrowserRouter>
    </WishlistProvider>
  </React.StrictMode>
);

