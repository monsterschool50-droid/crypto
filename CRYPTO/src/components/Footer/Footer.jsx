import React from 'react';
import './Footer.css';
// import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from 'react-icons/fa'; // Для реальных иконок
// import qrCode from '../../assets/qr-code.png'; // Пример импорта QR
// import playStore from '../../assets/play-store.png';
// import appStore from '../../assets/app-store.png';

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-content">

          {/* --- Колонка 1: Subscribe --- */}
          <div className="footer-column">
            <h3>Exclusive</h3>
            <h4>Subscribe</h4>
            <p>Get 10% off your first order</p>
            <div className="subscribe-form">
              <input type="email" placeholder="Enter your email" />
              <i className="send-icon"></i> {/* Иконка отправки ➢ */}
            </div>
          </div>

          {/* --- Колонка 2: Support --- */}
          <div className="footer-column">
            <h3>Support</h3>
            <p>111 Bijoy sarani, Dhaka, DH 1515, Bangladesh.</p>
            <p>exclusive@gmail.com</p>
            <p>+88015-88888-9999</p>
          </div>

          {/* --- Колонка 3: Account --- */}
          <div className="footer-column">
            <h3>Account</h3>
            <ul>
              <li><a href="#">My Account</a></li>
              <li><a href="#">Login / Register</a></li>
              <li><a href="#">Cart</a></li>
              <li><a href="#">Wishlist</a></li>
              <li><a href="#">Shop</a></li>
            </ul>
          </div>

          {/* --- Колонка 4: Quick Link --- */}
          <div className="footer-column">
            <h3>Quick Link</h3>
            <ul>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms Of Use</a></li>
              <li><a href="#">FAQ</a></li>
              <li><a href="#">Contact</a></li>
            </ul>
          </div>

          {/* --- Колонка 5: Download App --- */}
          <div className="footer-column">
            <h3>Download App</h3>
            <p className="app-promo">Save $3 with App New User Only</p>
            <div className="app-download-links">
              <img 
                src="https://via.placeholder.com/80x80/FFF/000?text=QR" 
                alt="QR Code" 
                className="qr-code"
              />
              <div className="app-stores">
                <img 
                  src="https://upload.wikimedia.org/wikipedia/commons/thumb/7/78/Google_Play_Store_badge_EN.svg/1280px-Google_Play_Store_badge_EN.svg.png" 
                  alt="Google Play" 
                />
                <img 
                  src="https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Download_on_the_App_Store_Badge.svg/1280px-Download_on_the_App_Store_Badge.svg.png" 
                  alt="App Store" 
                />
              </div>
            </div>
            <div className="social-links">
              {/* Вместо 'i' здесь должны быть реальные иконки */}
              <i>F</i> <i>T</i> <i>I</i> <i>L</i>
            </div>
          </div>

        </div>
      </div>
      
      {/* --- Нижняя полоса Copyright --- */}
      <div className="footer-bottom">
        <p>&copy; Copyright Rimel 2022. All right reserved</p>
      </div>
    </footer>
  );
};

export default Footer;