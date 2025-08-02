import React, { useRef } from 'react';
import '../style/FeaturedBooks.css';

import book1 from '../images/AmanCalledOve.jpg';
import book2 from '../images/alchemist.jpg';
import book3 from '../images/atomichabit.jpg';
import book4 from '../images/killmockinBird.jpg';
import book5 from '../images/power.jpg';
import book6 from '../images/jannatkypatty.jpg';
import book7 from '../images/sealed.jpg';

const books = [
  { img: book1, title: 'A man called Ove', author: 'Fredrik Backman', price: 'Rs. 899' },
  { img: book2, title: 'The Alchemist ', author: 'Paulo Coelho', price: 'Rs. 1199' },
  { img: book3, title: 'Atomic Habits', author: 'James Clear', price: 'Rs. 799' },
  { img: book4, title: 'To Kill a Mockingbird', author: 'Harper Lee', price: 'Rs. 699' },
  { img: book5, title: 'The Power of Now ', author: 'Eckhart Tolle', price: 'Rs. 1299' },
  { img: book6, title: 'Jannat ky patty', author: 'Nimrah Ahmed', price: 'Rs. 1799' },
  { img: book7, title: 'The Sealed Nectar', author: 'Safi-ur-Rahman al-Mubarakpuri', price: 'Rs. 599' },
];

const FeaturedBooks = () => {
  const scrollRef = useRef(null);

  const scrollLeft = () => {
    scrollRef.current.scrollLeft -= 300;
  };

  const scrollRight = () => {
    scrollRef.current.scrollLeft += 300;
  };

  return (
    <section className="featured-section">
      <h2 className="featured-title">Featured Books</h2>

      <button className="scroll-arrow left-arrow" onClick={scrollLeft}>
        &#8592;
      </button>

      <div className="books-scroll-container" ref={scrollRef}>
        {books.map((book, index) => (
          <div className="Feature-card" key={index}>
            <img src={book.img} alt={book.title} className="Feature-image" />
            <div className="Feature-details">
              <h4 className="Feature-title">{book.title}</h4>
              <p className="Feature-author">{book.author}</p>
              <p className="Feature-price">{book.price}</p>
            </div>
          </div>
        ))}
      </div>

      <button className="scroll-arrow right-arrow" onClick={scrollRight}>
        &#8594;
      </button>
    </section>
  );
};

export default FeaturedBooks;
