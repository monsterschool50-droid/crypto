import React from 'react';
import './PromoBanner.css';

const PromoBanner = () => {
  return (
    <section className="promo-banner-section">
      <div className="container">
        <div className="promo-banner-content">
          
          {/* --- Левая часть (Текст) --- */}
          <div className="promo-text-content">
            <span className="promo-category">Categories</span>
            <h2 className="promo-title">
              Enhance Your <br /> Music Experience
            </h2>
            
            {/* --- Таймер (другой стиль) --- */}
            <div className="promo-timer">
              <div className="promo-timer-block"><span>23</span><small>Hours</small></div>
              <div className="promo-timer-block"><span>05</span><small>Days</small></div>
              <div className="promo-timer-block"><span>59</span><small>Minutes</small></div>
              <div className="promo-timer-block"><span>35</span><small>Seconds</small></div>
            </div>

            <button className="btn btn-secondary">Buy Now!</button>
          </div>

          {/* --- Правая часть (Изображение) --- */}
          <div className="promo-image-content">
            {/* Плейсхолдер для динамика JBL */}
            <img 
              src="https://via.placeholder.com/500x300/FFFFFF/000000?text=JBL+Speaker" 
              alt="JBL Speaker" 
              className="promo-image"
            />
          </div>

        </div>
      </div>
    </section>
  );
};

export default PromoBanner;