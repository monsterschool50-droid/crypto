import React from 'react';
import './BestSelling.css';
import ProductCard from '../ProductCard/ProductCard'; // Переиспользуем нашу карточку!

// Новые фиктивные данные для этой секции
const bestSellingProducts = [
  {
    id: 5,
    name: 'The north coat',
    price: 260,
    oldPrice: 360,
    discount: 0, // В макете скидки нет
    rating: 5,
    reviews: 65,
    imageUrl: 'https://via.placeholder.com/270x250/F5F5F5/333?text=North+Coat'
  },
  {
    id: 6,
    name: 'Gucci duffle bag',
    price: 960,
    oldPrice: 1160,
    discount: 0,
    rating: 4.5,
    reviews: 65,
    imageUrl: 'https://via.placeholder.com/270x250/F5F5F5/333?text=Gucci+Bag'
  },
  {
    id: 7,
    name: 'RGB liquid CPU Cooler',
    price: 160,
    oldPrice: 170,
    discount: 0,
    rating: 4.5,
    reviews: 65,
    imageUrl: 'https://via.placeholder.com/270x250/F5F5F5/333?text=CPU+Cooler'
  },
  {
    id: 8,
    name: 'Small BookSelf',
    price: 360,
    oldPrice: 0, // Нет старой цены
    discount: 0,
    rating: 5,
    reviews: 65,
    imageUrl: 'https://via.placeholder.com/270x250/F5F5F5/333?text=BookSelf'
  },
];

const BestSelling = () => {
  return (
    <section className="best-selling-section">
      <div className="container">

        {/* --- Заголовок секции --- */}
        <div className="section-header">
          <div className="section-marker"></div>
          <span className="section-marker-title">This Month</span>
        </div>

        {/* --- Заголовок и кнопка "View All" --- */}
        <div className="best-selling-header">
          <h2>Best Selling Products</h2>
          <div className="header-action">
            <button className="btn btn-primary">View All</button>
          </div>
        </div>

        {/* --- Список Продуктов --- */}
        <div className="product-grid">
          {bestSellingProducts.map(product => (
            <ProductCard 
              key={product.id}
              product={product} 
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default BestSelling;