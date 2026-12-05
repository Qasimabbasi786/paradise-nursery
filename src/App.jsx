import React, { useEffect, useState } from 'react';
import AboutUs from './AboutUs.jsx';
import ProductList from './ProductList.jsx';
import CartItem from './CartItem.jsx';
import './App.css';

const PAGE_TITLES = {
  landing: 'Paradise Nursery | Where Green Meets Serenity',
  products: 'Plants | Paradise Nursery',
  cart: 'Shopping Cart | Paradise Nursery',
};

function App() {
  const [activeView, setActiveView] = useState('landing');

  useEffect(() => {
    document.title = PAGE_TITLES[activeView] || PAGE_TITLES.landing;
  }, [activeView]);

  if (activeView === 'products') {
    return <ProductList onNavigate={setActiveView} />;
  }

  if (activeView === 'cart') {
    return (
      <CartItem
        onNavigate={setActiveView}
        onContinueShopping={() => setActiveView('products')}
      />
    );
  }

  return (
    <div className="app-container">
      <div className="landing-page">
        <div className="background-image" aria-hidden="true" />
        <main className="content">
          <div className="landing-content">
            <h1>Paradise Nursery</h1>
            <div className="divider" aria-hidden="true" />
            <p className="landing-tagline">Where Green Meets Serenity</p>
            <button
              type="button"
              className="get-started-button"
              onClick={() => setActiveView('products')}
            >
              Get Started
            </button>
          </div>
          <div className="aboutus-container">
            <AboutUs />
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
