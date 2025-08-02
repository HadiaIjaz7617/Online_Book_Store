
import React from 'react';
import '../style/latestBlog.css';
import '../style/AllBlogs.css';
import { Link } from 'react-router-dom';
import img1 from '../images/child.webp';
import img2 from '../images/readbooks.jpeg';
import img3 from '../images/reading.webp';
import img4 from '../images/consistency.jpeg';
import img5 from '../images/kids.jpeg';
import img6 from '../images/screens.jpeg';
import img7 from '../images/bookshelf.webp';
import { useNavigate } from 'react-router-dom';
import { FaArrowLeft } from 'react-icons/fa';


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
  {
    id: 4,
    image: img4,
    title: 'How to build a daily reading habit',
    date: 'June 10, 2025',
    description: 'Small changes that can help you read consistently every day.',
  },
  {
    id: 5,
    image: img5,
    title: 'Top 5 children’s books of the decade',
    date: 'June 11, 2025',
    description: 'Discover beloved titles for kids aged 6 to 12.',
  },
  {
    id: 6,
    image: img6,
    title: 'Reading vs screen time for kids',
    date: 'June 12, 2025',
    description: 'Why books are better than screens for cognitive development.',
  },
  {
    id: 7,
    image: img7,
    title: 'Must-read classics for teenagers',
    date: 'June 13, 2025',
    description: 'Introduce timeless stories to your teen’s bookshelf.',
  },
];

const AllBlogs = () => {
  const navigate = useNavigate();

  return (
    <section className="blog-section">
        <button className="back-button" onClick={() => navigate(-1)}>
  <FaArrowLeft style={{ marginRight: '8px' }} /> Back
</button> 
      <h2>All Blog Posts</h2>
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
    </section>
  );
};

export default AllBlogs;
