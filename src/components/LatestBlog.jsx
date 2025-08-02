// src/components/LatestBlog.jsx
import React from 'react';
import '../style/latestBlog.css';
import { Link } from 'react-router-dom';
import img1 from '../images/child.webp';
import img2 from '../images/readbooks.jpeg';
import img3 from '../images/reading.webp';

const blogs = [
  {
    id: 1,
    image: img1,
    title: 'Why reading is important for our children?',
    date: 'June 5, 2025',
    description: 'Reading strengthens imagination and builds vocabulary.',
  },
  {
    id: 2,
    image: img2,
    title: 'What books we should read in 2025?',
    date: 'June 7, 2025',
    description: 'Explore trending genres and expert-recommended titles.',
  },
  {
    id: 3,
    image: img3,
    title: 'Benefits of reading: Smart, Diligent, Happy',
    date: 'June 9, 2025',
    description: 'Reading sharpens memory, boosts mood, and builds empathy.',
  },
];

const LatestBlog = () => {
  return (
    <section className="blog-section">
      <h2>Latest Blog</h2>
      <div className="blog-cards">
        {blogs.map((blog, index) => (
          <Link to={`/blog/${blog.id}`} className="blog-card" key={index}>
            <img src={blog.image} alt={blog.title} />
            <div className="blog-content">
              <h4>{blog.title}</h4>
              <p className="date">{blog.date}</p>
              <p className="desc">{blog.description}</p>
            </div>
          </Link>
        ))}
      </div>

     
      <Link to="/all-blogs" className="view-all">View All</Link>
    </section>
  );
};

export default LatestBlog;
