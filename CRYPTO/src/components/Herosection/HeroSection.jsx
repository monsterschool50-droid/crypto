import React from 'react';
import './HeroSection.css'; // Стили для HeroSection

const HeroSection = () => {
  return (
    <section className="hero-section">
      <div className="container hero-container">
        <div className="hero-sidebar">
          <ul>
            <li><a href="#">Woman’s Fashion</a></li>
            <li><a href="#">Men’s Fashion</a></li>
            <li><a href="#">Electronics</a></li>
            <li><a href="#">Home & Lifestyle</a></li>
            <li><a href="#">Medicine</a></li>
            <li><a href="#">Sports & Outdoor</a></li>
            <li><a href="#">Baby’s & Toys</a></li>
            <li><a href="#">Groceries & Pets</a></li>
            <li><a href="#">Health & Beauty</a></li>
          </ul>
        </div>
        <div className="hero-banner">
          {/* Это баннер с изображением MacBook и надписью "Up to 10% off Voucher" */}
          <div className="banner-content">
            <div className="brand-logo">
              {/* Здесь будет логотип Apple или похожий */}
              <img src="https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg" alt="Apple Logo" />
            </div>
            <h2>Up to 10% off Voucher</h2>
            <p>
              <a href="#" className="shop-now-banner-link">Shop Now</a>
              <i className="arrow-right-icon"></i> {/* Иконка стрелки вправо */}
            </p>
          </div>
          {/* Фоновое изображение */}
          <img src="https://stores-apple.com/blog/smartfon-apple-iphone-14-pro-max-1.jpg" alt="MacBook Banner" className="banner-image" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;