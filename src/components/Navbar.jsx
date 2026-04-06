import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import './Navbar.css';

const Navbar = () => {
  const { getCartCount, toggleCart } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const cartCount = getCartCount();

  return (
    <nav className="navbar">
      <div className="navbar-container">

        <div className="navbar-logo">
          <h1>TrendThread</h1>
        </div>

        <div className="navbar-search">
          <input
            type="text"
            placeholder="Search clothes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button className="search-btn">&#128269;</button>
        </div>

        <button
          className="mobile-menu-btn"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? '✕' : '☰'}
        </button>

        <ul className={`navbar-menu ${isMenuOpen ? 'active' : ''}`}>
          <li><a href="#home" onClick={() => setIsMenuOpen(false)}>Home</a></li>
          <li><a href="#products" onClick={() => setIsMenuOpen(false)}>Products</a></li>
          <li><a href="#about" onClick={() => setIsMenuOpen(false)}>About</a></li>
          <li><a href="#contact" onClick={() => setIsMenuOpen(false)}>Contact</a></li>
        </ul>

        <button className="cart-btn" onClick={toggleCart}>
          🛒
          {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
        </button>

      </div>
    </nav>
  );
};

export default Navbar;
