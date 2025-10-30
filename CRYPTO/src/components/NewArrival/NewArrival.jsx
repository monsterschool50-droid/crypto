import React from 'react';
import './NewArrival.css';

const NewArrival = () => {
  return (
    <section className="new-arrival-section">
      <div className="container">

        {/* --- Заголовок секции --- */}
        <div className="section-header">
          <div className="section-marker"></div>
          <span className="section-marker-title">Featured</span>
        </div>

        <div className="new-arrival-header">
          <h2>New Arrival</h2>
        </div>

        {/* --- Сетка баннеров --- */}
        <div className="arrival-grid">
          
          {/* --- Левый большой баннер (PlayStation) --- */}
          <div className="arrival-card large-card">
            {/* Плейсхолдер для PS5 */}
            <img 
              src="https://via.placeholder.com/570x600/333/FFF?text=PlayStation+5" 
              alt="PlayStation 5" 
              className="arrival-bg-image"
            />
            <div className="arrival-content">
              <h3>PlayStation 5</h3>
              <p>Black and White version of the PS5 coming out on sale.</p>
              <a href="#" className="shop-now-link-white">Shop Now</a>
            </div>
          </div>

          {/* --- Правая колонка с двумя баннерами --- */}
          <div className="right-column">
            
            {/* --- Правый верхний баннер (Women) --- */}
            <div className="arrival-card small-card">
              {/* Плейсхолдер для Women's Collection */}
              <img 
                src="https://via.placeholder.com/570x284/777/FFF?text=Woman's+Collection" 
                alt="Woman's Collection" 
                className="arrival-bg-image"
              />
              <div className="arrival-content">
                <h3>Woman's Collections</h3>
                <p>Featured woman collections that give you another vibe.</p>
                <a href="#" className="shop-now-link-white">Shop Now</a>
              </div>
            </div>

            {/* --- Правый нижний баннер (Speakers) --- */}
            <div className="arrival-card small-card">
              {/* Плейсхолдер для Speakers */}
              <img 
                src="https://via.placeholder.com/570x284/CCC/000?text=Speakers" 
                alt="Speakers" 
                className="arrival-bg-image"
              />
              <div className="arrival-content dark-text"> {/* Другой цвет текста */}
                <h3>Speakers</h3>
                <p>Amazon wireless speakers.</p>
                <a href="#" className="shop-now-link-black">Shop Now</a>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default NewArrival;