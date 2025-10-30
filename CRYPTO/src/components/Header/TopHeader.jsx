import React from 'react';
import './Header.css'; // Стили для хедера

const TopHeader = () => {
  return (
    <div className="top-header">
      <div className="container">
        <div className="top-header-content">
          <p>
            Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%!{' '}
            <a href="#" className="shop-now-link">ShopNow</a>
          </p>
          <div className="top-header-right">
            <span>English</span>
            <i className="arrow-down-icon"></i> {/* Здесь будет иконка стрелки вниз */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopHeader;