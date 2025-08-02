
// // import React from 'react';
// // import { useParams } from 'react-router-dom';
// // import { booksData } from '../data/BooksData';
// // import BookCard from '../components/BookCard';
// // import '../style/BooksPage.css';

// // import BackArrow from '../components/BackArrow';

// // const BooksPage = () => {
// //   const { category } = useParams();
// //   const decodedCategory = decodeURIComponent(category);
// //   const books = booksData[decodedCategory] || [];

// //   return (
// //     <div className="books-page">
// //         <BackArrow />
// //       <h2 className="books-title">Books in {decodedCategory}</h2>
// //       {books.length > 0 ? (
// //         <div className="books-grid">
// //           {books.map((book) => (
// //             <BookCard key={book.id} book={book} />
// //           ))}
// //         </div>
// //       ) : (
// //         <p>No books found for this category.</p>
// //       )}
        
// //     </div>
// //   );
// // };

// // export default BooksPage;

// import React, { useEffect, useState } from 'react';
// import { useParams } from 'react-router-dom';
// import BookCard from '../components/BookCard';
// import BackArrow from '../components/BackArrow';
// import '../style/BooksPage.css';

// const BooksPage = () => {
//   const { category } = useParams();
//   const decodedCategory = decodeURIComponent(category);

//   const [books, setBooks] = useState([]);
//   const [loading, setLoading] = useState(true);

//  useEffect(() => {
//   fetch('http://localhost:5000/api/BooksData')

//     .then((res) => res.json())
//     .then((data) => {
//       console.log("Fetched data:", data); // 👈 ADD THIS
//       console.log("Decoded category:", decodedCategory); // 👈 ADD THIS

//       const filteredBooks = data[decodedCategory] || [];
//       setBooks(filteredBooks);
//       setLoading(false);
//     })
//     .catch((error) => {
//       console.error('Error fetching books:', error);
//       setLoading(false);
//     });
// }, [decodedCategory]);

//   return (
//     <div className="books-page">
//       <BackArrow />
//       <h2 className="books-title">Books in {decodedCategory}</h2>

//       {loading ? (
//         <p>Loading books...</p>
//       ) : books.length > 0 ? (
//         <div className="books-grid">
//           {books.map((book) => (
//             <BookCard key={book.id} book={book} />
//           ))}
//         </div>
//       ) : (
//         <p>No books found for this category.</p>
//       )}
//     </div>
//   );
// };

// export default BooksPage; 

import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import BookCard from '../components/BookCard';
import BackArrow from '../components/BackArrow';
import '../style/BooksPage.css';

const BooksPage = () => {
  const { category } = useParams();
  const decodedCategory = decodeURIComponent(category);

  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/BooksData');
        console.log("Fetched data:", response.data); // Debugging line
        console.log("Decoded category:", decodedCategory); // Debugging line
        const res = response.data;  

        const filteredBooks = res.data[decodedCategory] || [];
        setBooks(filteredBooks);
        setLoading(false);
      }
      catch(err) {
        console.error('Error fetching books:', err);
        setLoading(false);
      }}
  }, [decodedCategory]);

  return (
    <div className="books-page">
      <BackArrow />
      <h2 className="books-title">Books in {decodedCategory}</h2>

      {loading ? (
        <p>Loading books...</p>
      ) : books.length > 0 ? (
        <div className="books-grid">
          {books.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      ) : (
        <p>No books found for this category.</p>
      )}
    </div>
  );
};

export default BooksPage;
