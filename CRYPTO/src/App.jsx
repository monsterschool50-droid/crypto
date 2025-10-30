import React from 'react';
import './App.css';
import TopHeader from './components/Header/TopHeader';
import MainHeader from './components/Header/MainHeader';
import HeroSection from './components/HeroSection/HeroSection';
import FlashSales from './components/FlashSales/FlashSales';
import CategoryBrowse from './components/CategoryBrowse/CategoryBrowse';
import BestSelling from './components/BestSelling/BestSelling';
import PromoBanner from './components/PromoBanner/PromoBanner';
import ExploreProducts from './components/ExploreProducts/ExploreProducts'; // 1. Импортируем
import NewArrival from './components/NewArrival/NewArrival';
import Services from './components/Services/Services';
import Footer from './components/Footer/Footer';

function App() {
  return (
    <div className="App">
      <TopHeader />
      <MainHeader />
      <HeroSection />

      <main className="main-content">
        <FlashSales />
        <CategoryBrowse />
        <BestSelling />
        <PromoBanner />
        <ExploreProducts />
        <NewArrival />
        <Services />

      </main>

      <Footer />

    </div>
  );
}

export default App;