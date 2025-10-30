import React from 'react';
import './Header.css';

const MainHeader = () => {
  return (
    <header className="main-header">
      <div className="container">
        <div className="main-header-content">
          <div className="logo">
            <a href="/">Exclusive</a>
          </div>
          <nav className="main-nav">
            <ul>
              <li><a href="/">Home</a></li>
              <li><a href="/contact">Contact</a></li>
              <li><a href="/about">About</a></li>
              <li><a href="/signup">Sign Up</a></li>
            </ul>
          </nav>
          <div className="header-actions">
            <div className="search-box">
              <input type="text" placeholder="What are you looking for?" />
              <i className="search-icon"></i> {/* Иконка поиска */}
            </div>
            <div className="action-icons">
              <i className="wishlist-icon"></i> {/* Иконка избранного */}
              <i className="cart-icon"></i> {/* Иконка корзины */}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default MainHeader;