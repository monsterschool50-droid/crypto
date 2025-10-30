import React from 'react';
import './FlashSales.css';
import ProductCard from '../ProductCard/ProductCard'; // Импортируем нашу карточку
import dds from '../../assets/keyboard.png';

// Фиктивные данные для товаров
const flashProducts = [
  {
    id: 1,
    name: 'HAVIT HV-G92 Gamepad',
    price: 120,
    oldPrice: 160,
    discount: 40,
    rating: 5,
    reviews: 88,
    image: 'CRYPTO/src/assets/keyboard.png'
  },
  {
    id: 2,
    name: 'AK-900 Wired Keyboard',
    price: 960,
    oldPrice: 1160,
    discount: 35,
    rating: 4.5,
    reviews: 75,
  imageUrl: 'CRYPTO/src/assets/keyboard.png'
  },
  {
    id: 3,
    name: 'IPS LCD Gaming Monitor',
    price: 370,
    oldPrice: 400,
    discount: 30,
    rating: 5,
    reviews: 99,
    imageUrl: 'https://via.placeholder.com/270x250/F5F5F5/333?text=Monitor'
  },
  {
    id: 4,
    name: 'S-Series Comfort Chair',
    price: 375,
    oldPrice: 400,
    discount: 25,
    rating: 4,
    reviews: 150,
    imageUrl: 'https://via.placeholder.com/270x250/F5F5F5/333?text=Chair'
  },
  // Можно добавить больше продуктов
];

const FlashSales = () => {
  return (
    <section className="flash-sales-section">
      <div className="container">
        
        {/* --- Заголовок секции --- */}
        <div className="section-header">
          <div className="section-marker"></div>
          <span className="section-marker-title">Today's</span>
        </div>
        
        {/* --- Таймер и Навигация --- */}
        <div className="flash-sales-header">
          <h2>Flash Sales</h2>
          <div className="countdown-timer">
            {/* Здесь будет компонент таймера, пока просто верстка */}
            <div className="timer-block"><span>03</span><small>Days</small></div>
            <div className="timer-colon">:</div>
            <div className="timer-block"><span>23</span><small>Hours</small></div>
            <div className="timer-colon">:</div>
            <div className="timer-block"><span>19</span><small>Minutes</small></div>
            <div className="timer-colon">:</div>
            <div className="timer-block"><span>56</span><small>Seconds</small></div>
          </div>
          <div className="carousel-nav">
            <button className="nav-arrow prev-arrow">
              <i className="arrow-left-icon"></i> {/* Иконка влево */}
            </button>
            <button className="nav-arrow next-arrow">
              <i className="arrow-right-icon"></i> {/* Иконка вправо */}
            </button>
          </div>
        </div>

        {/* --- Список Продуктов (Карусель) --- */}
        <div className="product-carousel">
          {flashProducts.map(product => (
            <ProductCard 
              key={product.id}
              product={product} 
            />
          ))}
        </div>

        {/* --- Кнопка "Посмотреть все" --- */}
        <div className="section-footer">
          <button className="btn btn-primary">View All Products</button>
        </div>

      </div>
    </section>
  );
};

export default FlashSales;