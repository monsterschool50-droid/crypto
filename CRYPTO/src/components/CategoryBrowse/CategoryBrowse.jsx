import React from 'react';
import './CategoryBrowse.css';
import CategoryCard from './CategoryCard'; // Отдельный компонент для карточки

// Фиктивные данные для категорий
// В реальном проекте иконки были бы SVG-компонентами
const categories = [
  { id: 1, name: 'Phones', icon: '📱' },
  { id: 2, name: 'Computers', icon: '💻' },
  { id: 3, name: 'SmartWatch', icon: '⌚' },
  { id: 4, name: 'Camera', icon: '📷' },
  { id: 5, name: 'HeadPhones', icon: '🎧' },
  { id: 6, name: 'Gaming', icon: '🎮' },
];

const CategoryBrowse = () => {
  return (
    <section className="category-browse-section">
      <div className="container">

        {/* --- Заголовок секции --- */}
        <div className="section-header">
          <div className="section-marker"></div>
          <span className="section-marker-title">Categories</span>
        </div>

        {/* --- Заголовок и навигация --- */}
        <div className="category-header">
          <h2>Browse By Category</h2>
          <div className="carousel-nav">
            <button className="nav-arrow prev-arrow">
              <i className="arrow-left-icon"></i>
            </button>
            <button className="nav-arrow next-arrow">
              <i className="arrow-right-icon"></i>
            </button>
          </div>
        </div>

        {/* --- Список категорий --- */}
        <div className="category-list">
          {categories.map(category => (
            <CategoryCard 
              key={category.id}
              icon={category.icon}
              name={category.name}
            />
          ))}
        </div>
        
        {/* --- Горизонтальный разделитель --- */}
        <hr className="section-divider" />

      </div>
    </section>
  );
};

export default CategoryBrowse;