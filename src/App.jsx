import React from 'react';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <CartProvider>
      <div className="App">
        <Navbar />
        <main>
          <section className="hero" id="home">
            <div className="hero-content">
              <h1>Welcome to TrendThread</h1>
              <p>Explore the latest fashion for Men, Women & Kids</p>
              <a href="#products" className="hero-btn">Shop Now</a>
            </div>
          </section>
          <ProductList />
        </main>
        <Footer />
        <Cart />
      </div>
    </CartProvider>
  );
}

export default App;
