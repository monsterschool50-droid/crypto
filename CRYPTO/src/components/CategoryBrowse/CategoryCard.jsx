import React from 'react';
import './CategoryBrowse.css'; // Мы можем использовать тот же CSS-файл

const CategoryCard = ({ icon, name }) => {
  return (
    <a href="#" className="category-card">
      <div className="category-icon">{icon}</div>
      <h4 className="category-name">{name}</h4>
    </a>
  );
};

export default CategoryCard;