import React from 'react';
import './ExploreProducts.css';
import ProductCard from '../ProductCard/ProductCard'; // Снова используем!

// Фиктивные данные для 8 продуктов
const exploreProducts = [
  {
    id: 9,
    name: 'Breed Dry Dog Food',
    price: 100,
    oldPrice: 0,
    discount: 0,
    rating: 3.5,
    reviews: 35,
    imageUrl: 'https://via.placeholder.com/270x250/F5F5F5/333?text=Dog+Food'
  },
  {
    id: 10,
    name: 'CANON EOS DSLR Camera',
    price: 360,
    oldPrice: 0,
    discount: 0,
    rating: 4,
    reviews: 95,
    imageUrl: 'https://via.placeholder.com/270x250/F5F5F5/333?text=DSLR+Camera'
  },
  {
    id: 11,
    name: 'ASUS FHD Gaming Laptop',
    price: 700,
    oldPrice: 0,
    discount: 0,
    rating: 5,
    reviews: 325,
    imageUrl: 'https://via.placeholder.com/270x250/F5F5F5/333?text=Gaming+Laptop'
  },
  {
    id: 12,
    name: 'Curology Product Set',
    price: 500,
    oldPrice: 0,
    discount: 0,
    rating: 4,
    reviews: 145,
    imageUrl: 'https://via.placeholder.com/270x250/F5F5F5/333?text=Curology+Set'
  },
  {
    id: 13,
    name: 'Kids Electric Car',
    price: 960,
    oldPrice: 0,
    discount: 30, // Скидка!
    rating: 5,
    reviews: 65,
    imageUrl: 'https://via.placeholder.com/270x250/F5F5F5/333?text=Kids+Car'
  },
  {
    id: 14,
    name: 'Jr. Zoom Soccer Cleats',
    price: 1160,
    oldPrice: 0,
    discount: 0,
    rating: 4.5,
    reviews: 35,
    imageUrl: 'https://via.placeholder.com/270x250/F5F5F5/333?text=Soccer+Cleats'
  },
  {
    id: 15,
    name: 'GP11 Shooter USB Gamepad',
    price: 660,
    oldPrice: 0,
    discount: 0,
    rating: 4.5,
    reviews: 55,
    imageUrl: 'https://via.placeholder.com/270x250/F5F5F5/333?text=Gamepad+USB'
  },
  {
    id: 16,
    name: 'Quilted Satin Jacket',
    price: 660,
    oldPrice: 0,
    discount: 0,
    rating: 4.5,
    reviews: 55,
    imageUrl: 'https://via.placeholder.com/270x250/F5F5F5/333?text=Satin+Jacket'
  },
];

const ExploreProducts = () => {
  return (
    <section className="explore-products-section">
      <div className="container">

        {/* --- Заголовок секции --- */}
        <div className="section-header">
          <div className="section-marker"></div>
          <span className="section-marker-title">Our Products</span>
        </div>

        {/* --- Заголовок и навигация --- */}
        <div className="explore-header">
          <h2>Explore Our Products</h2>
          <div className="carousel-nav">
            <button className="nav-arrow prev-arrow">
              <i className="arrow-left-icon"></i>
            </button>
            <button className="nav-arrow next-arrow">
              <i className="arrow-right-icon"></i>
            </button>
          </div>
        </div>

        {/* --- Сетка Продуктов (2 ряда) --- */}
        <div className="product-grid-explore">
          {exploreProducts.map(product => (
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

export default ExploreProducts;