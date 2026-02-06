import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="App">
      {/* Navigation */}
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-container">
          <div className="logo">
            🌶️ A-ONE BIRYANI
          </div>
          <ul className="nav-menu">
            <li>
              <a href="#home" className="nav-link" onClick={(e) => {
                e.preventDefault();
                scrollToSection('home');
              }}>
                🏠 Location
              </a>
            </li>
            <li>
              <a href="#about" className="nav-link" onClick={(e) => {
                e.preventDefault();
                scrollToSection('about');
              }}>
                👥 About Us
              </a>
            </li>
            <li>
              <a href="#menu" className="nav-link" onClick={(e) => {
                e.preventDefault();
                scrollToSection('menu');
              }}>
                🍽️ Menu
              </a>
            </li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-content fade-in">
          <h1>Welcome to A-One Biryani Centre</h1>
          <p>
            Experience the authentic taste of traditional biryani, crafted with passion and served with love. 
            Every grain tells a story of rich spices and culinary excellence.
          </p>
          <a 
            href="https://maps.app.goo.gl/X5oSUGTyBkGp9bw96" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="btn"
          >
            📍 Find Us on Google Maps
          </a>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about-section">
        <div className="container">
          <h2 className="section-title">About A-One Biryani Centre</h2>
          <div className="about-grid">
            <div className="about-card fade-in">
              <h3>Get in Touch</h3>
              <p>
                Call us for takeaway orders and parcel service. We prepare fresh, 
                delicious biryani ready for you to take home!
              </p>
              <p className="contact-info">📞 9486415337</p>
            </div>
            <div className="about-card fade-in">
              <h3>Location</h3>
              <p>📍 Puducherry</p>
              <a 
                href="https://maps.app.goo.gl/X5oSUGTyBkGp9bw96" 
                target="_blank" 
                rel="noopener noreferrer"
                style={{ color: '#c41e3a', textDecoration: 'underline', marginTop: '0.5rem', display: 'inline-block' }}
              >
                View on Map
              </a>
            </div>
            <div className="about-card fade-in">
              <h3>Specialty</h3>
              <p>🍴 Authentic Biryani & Grilled Delicacies</p>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="map-section">
        <div className="container">
          <h2 className="section-title">Visit Us</h2>
          <div className="map-container fade-in">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3903.2345697891234!2d79.8!3d11.9!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5361ab0000000%3A0x0!2zMTHCsDU0JzAwLjAiTiA3OcKwNDgnMDAuMCJF!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin"
              width="100%"
              height="450"
              style={{ border: 0, borderRadius: '15px' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="A-One Biryani Centre Location"
            ></iframe>
            <div className="map-info">
              <p>📍 A-One Biryani Centre, Puducherry</p>
              <a 
                href="https://maps.app.goo.gl/X5oSUGTyBkGp9bw96" 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn"
                style={{ marginTop: '1rem' }}
              >
                Get Directions
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="gallery-section">
        <div className="container">
          <h2 className="section-title">Our Ambiance</h2>
          <div className="gallery-grid">
            <div className="gallery-item fade-in">
              <div className="gallery-image">🏪</div>
              <p className="gallery-caption">Our Shop Front</p>
            </div>
            <div className="gallery-item fade-in">
              <div className="gallery-image">🍳</div>
              <p className="gallery-caption">Kitchen Excellence</p>
            </div>
            <div className="gallery-item fade-in">
              <div className="gallery-image">📦</div>
              <p className="gallery-caption">Parcel Service</p>
            </div>
            <div className="gallery-item fade-in">
              <div className="gallery-image">👨‍🍳</div>
              <p className="gallery-caption">Master Chefs</p>
            </div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="story-section">
        <div className="container">
          <h2 className="section-title">Our Story</h2>
          <div className="story-content fade-in">
            <p>
              At A-One Biryani Centre, we believe in preserving the traditional art of 
              biryani-making while serving it with modern hospitality. Each dish is prepared 
              fresh to order with carefully selected spices, premium ingredients, and decades 
              of culinary expertise. We specialize in parcel service, ensuring you can enjoy 
              authentic, restaurant-quality biryani in the comfort of your home. Our commitment 
              to quality and authentic flavors has made us a beloved destination for food lovers 
              across Puducherry.
            </p>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="menu-section">
        <div className="container">
          <h2 className="section-title">Our Signature Menu</h2>
          <div className="menu-grid">
            <div className="menu-item fade-in">
              <div className="menu-icon">🍗</div>
              <h3>Chicken Biryani</h3>
              <p className="menu-description">
                Tender chicken pieces marinated in aromatic spices, layered with fragrant basmati rice
              </p>
              <p className="menu-price">₹110</p>
            </div>

            <div className="menu-item fade-in">
              <div className="menu-icon">🥩</div>
              <h3>Mutton Biryani</h3>
              <p className="menu-description">
                Succulent mutton slow-cooked to perfection with premium spices and saffron-infused rice
              </p>
              <p className="menu-price">₹220</p>
            </div>

            <div className="menu-item fade-in">
              <div className="menu-icon">🌶️</div>
              <h3>Chicken 65 Biryani</h3>
              <p className="menu-description">
                Spicy Chicken 65 combined with flavorful biryani for a fiery fusion experience
              </p>
              <p className="menu-price">₹130</p>
            </div>

            <div className="menu-item fade-in">
              <div className="menu-icon">🍲</div>
              <h3>Kaadai</h3>
              <p className="menu-description">
                Rich, spicy curry prepared in traditional kadai with bell peppers and aromatic spices
              </p>
              <p className="menu-price">₹90 per Kaadai</p>
            </div>

            <div className="menu-item fade-in">
              <div className="menu-icon">🔥</div>
              <h3>Chicken 65</h3>
              <p className="menu-description">
                Crispy, spicy fried chicken bites - a South Indian classic appetizer
              </p>
              <p className="menu-price">₹70 per 100 grams</p>
            </div>
          </div>

          <div className="special-note fade-in">
            <h3>⭐ Special Note</h3>
            <p>
              All dishes are prepared fresh to order. Call ahead for bulk orders and special occasions!
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>© 2024 A-One Biryani Centre. All rights reserved.</p>
          <p>📍 Puducherry | 📞 9486415337</p>
          <p>Crafted with ❤️ and authentic spices</p>
        </div>
      </footer>
    </div>
  );
}

export default App;