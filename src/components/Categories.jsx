import React from 'react';
import { useNavigate } from 'react-router-dom'; // ✅ FIXED
import '../style/Categories.css';

import RomcomImg from '../images/romcom.jpg';
import HistoryImg from '../images/histroy.jpg';
import UrduImg from '../images/urdu.jpg';
import ScifiImg from '../images/Scific.jpg';
import ReligionImg from '../images/Religious.jpg';
import LiteratureImg from '../images/literature.jpg';
import BiographiesImg from '../images/biography.jpg';

const categories = [
  { img: RomcomImg, name: 'Romcom' },
  { img: HistoryImg, name: 'History' },
  { img: UrduImg, name: 'Urdu' },
  { img: ScifiImg, name: 'Science Fiction' },
  { img: ReligionImg, name: 'Religion & Spirituality' },
  { img: LiteratureImg, name: 'Literature' },
  { img: BiographiesImg, name: 'Biographies' },
];

const Categories = () => {
  const navigate = useNavigate();

  const handleClick = (categoryName) => {
    const encodedName = encodeURIComponent(categoryName);
    navigate(`/books/${encodedName}`); // ✅ FIXED
  };

  return (
    <section className="categories-section">
      <h2 className="categories-title">View All Categories</h2>
      <div className="categories-row">
        {categories.map((c, i) => (
          <div
            className="circle-card-container"
            key={i}
            onClick={() => handleClick(c.name)} // ✅ ADDED
            style={{ cursor: 'pointer' }} // optional for better UX
          >
            <div className="circle-outline">
              <img src={c.img} alt={c.name} className="hover-img" />
            </div>
            <p className="category-name-label">{c.name}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Categories;
