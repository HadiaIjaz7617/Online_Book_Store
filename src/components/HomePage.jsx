import React from 'react';
import BooksOfMonth from './BooksOfMonth';
import Testimonials from './Testimonials';
import BlogSection from './Blogsection';
import Partnership from './Partnership';
import Footer from './Footer';

const HomePage = () => {
  return (
    <div>
      <BooksOfMonth />
      <Testimonials />
      <BlogSection />
      <Partnership />
      <Footer />
    </div>
  );
};

export default HomePage;
