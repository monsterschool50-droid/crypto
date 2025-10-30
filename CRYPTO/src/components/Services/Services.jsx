import React from 'react';
import './Services.css';
import ServiceCard from './ServiceCard'; // Импортируем карточку услуги

// Фиктивные данные
const servicesData = [
  {
    id: 1,
    icon: '🚚', // Плейсхолдер для иконки доставки
    title: 'FREE AND FAST DELIVERY',
    description: 'Free delivery for all orders over $140'
  },
  {
    id: 2,
    icon: '🎧', // Плейсхолдер для иконки поддержки
    title: '24/7 CUSTOMER SERVICE',
    description: 'Friendly 24/7 customer support'
  },
  {
    id: 3,
    icon: '🛡️', // Плейсхолдер для иконки гарантии
    title: 'MONEY BACK GUARANTEE',
    description: 'We reurn money within 30 days'
  }
];

const Services = () => {
  return (
    <section className="services-section">
      <div className="container">
        <div className="services-grid">
          {servicesData.map(service => (
            <ServiceCard
              key={service.id}
              icon={service.icon}
              title={service.title}
              description={service.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;