import React from 'react';
import './ProductCard.css';
// import { FaStar, FaRegStar, FaHeart, FaEye } from 'react-icons/fa'; // Пример для реальных иконок

const ProductCard = ({ product }) => {
  const { name, price, oldPrice, discount, rating, reviews, imageUrl } = product;
  
  // Функция для рендеринга звезд (упрощенная)
  const renderRating = (rating) => {
    // В реальном проекте здесь была бы логика для FaStar, FaRegStar
    return `⭐ ${rating} (${reviews})`; 
  };

  return (
    <div className="product-card">
      <div className="product-image-container">
        {discount && (
          <div className="discount-badge">-{discount}%</div>
        )}
        <div className="product-actions">
          <button className="action-btn"><i className="wishlist-icon"></i></button> {/* Иконка сердца */}
          <button className="action-btn"><i className="view-icon"></i></button> {/* Иконка глаза */}
        </div>
        <img src={imageUrl} alt={name} className="product-image" />
        <button className="add-to-cart-btn">Add To Cart</button>
      </div>
      <div className="product-info">
        <h3 className="product-name">{name}</h3>
        <div className="product-price">
          <span className="current-price">${price}</span>
          {oldPrice && (
            <span className="old-price">${oldPrice}</span>
          )}
        </div>
        <div className="product-rating">
          {renderRating(rating)}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;