import React, { useRef } from 'react';
import { Routes, Route } from 'react-router-dom';
import { WishlistProvider } from './Context/wishlistcontext';

import Header from './components/Header';
import HeroSection from './components/HeroSection';
import Features from './components/Features';
import Categories from './components/Categories';
import FeaturedBooks from './components/FeaturedBooks';
import BookOfTheMonth from './components/BookOfTheMonth';
import LatestBlog from './components/LatestBlog';
import BlogDetail from './components/BlogDetail';
import Footer from './components/Footer';
import AllBlogs from './components/AllBlogs';
import BuyNow from './components/BuyNow';
import CartPage from './components/CartPage';
import Login from './Context/Login';
import Signup from './Context/Signup';
import MyAccount from './Context/MyAccount';
import BooksPage from './components/BooksPage';
import WishlistPage from './components/Wishlist';
import CheckToProceed from './components/CheckToProceed';
import ConfirmPurchase from './components/ConfirmPage';
import ServicesPage from './components/ServicesPage';
import ContactPage from './components/ContactPage';
import AdminDashboard from './components/AdminDashboard';


function App() {
  const categoriesRef = useRef(null);

  const scrollToCategories = () => {
    if (categoriesRef.current) {
      categoriesRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <Header />
       <WishlistProvider>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <HeroSection scrollToCategories={scrollToCategories} />
              <Features />
              <div ref={categoriesRef}>
                <Categories />
              </div>
              <FeaturedBooks />
              <BookOfTheMonth />
              <LatestBlog />
              <Footer />
            </>
          }
        />
        <Route path="/all-blogs" element={<AllBlogs />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/wishlist" element={<WishlistPage />} />
        <Route path="/blog/:id" element={<BlogDetail />} />
        <Route path="/buy-bismil" element={<BuyNow />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/myaccount" element={<MyAccount />} />
        <Route path="/books/:category" element={<BooksPage />} />
        <Route path="/buy-now" element={<CheckToProceed />} />
        <Route path="/confirm-purchase" element={<ConfirmPurchase />} />
         <Route path="/services" element={<ServicesPage />} />
        <Route path="/contact" element={<ContactPage />} />
          <Route path="/admin" element={<AdminDashboard />} />


      </Routes>
      </WishlistProvider>
    </>
  );
}

export default App;
