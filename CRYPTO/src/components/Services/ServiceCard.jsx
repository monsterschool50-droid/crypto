import React from 'react';
import './Services.css'; // Используем тот же CSS-файл

const ServiceCard = ({ icon, title, description }) => {
  return (
    <div className="service-card">
      <div className="service-icon-wrapper">
        <div className="service-icon-bg">
          <span className="service-icon">{icon}</span>
        </div>
      </div>
      <h3 className="service-title">{title}</h3>
      <p className="service-description">{description}</p>
    </div>
  );
};

export default ServiceCard;