import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice.jsx';
import { plantsArray } from './data/plantsData.js';
import Navbar from './Navbar.jsx';
import './ProductList.css';

function ProductList({ onNavigate }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const [liveStatus, setLiveStatus] = useState('');

  const addedPlantNames = new Set(cartItems.map((item) => item.name));

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
    setLiveStatus(`${plant.name} added to your shopping cart.`);
  };

  return (
    <div className="product-page">
      <Navbar activeView="products" onNavigate={onNavigate} />

      <main className="product-main" id="catalog-content">
        <div className="catalog-intro">
          <h1>Our Botanical Collection</h1>
          <p>
            Explore curated houseplants nurtured in our greenhouse, grouped by
            indoor benefit and care level.
          </p>
        </div>

        <p className="visually-hidden" aria-live="polite">
          {liveStatus}
        </p>

        <div className="category-stack">
          {plantsArray.map((section) => (
            <section
              key={section.category}
              className="category-section"
              aria-labelledby={`cat-${section.category
                .toLowerCase()
                .replace(/\s+/g, '-')}`}
            >
              <div className="category-heading-wrap">
                <h2
                  id={`cat-${section.category
                    .toLowerCase()
                    .replace(/\s+/g, '-')}`}
                  className="category-heading"
                >
                  {section.category}
                </h2>
              </div>

              <ul className="product-grid" role="list">
                {section.plants.map((plant) => {
                  const isAdded = addedPlantNames.has(plant.name);
                  return (
                    <li key={plant.name} className="product-card">
                      <div className="product-image-wrap">
                        <img
                          className="product-image"
                          src={plant.image}
                          alt={plant.name}
                          width="360"
                          height="270"
                          loading="lazy"
                        />
                        <span className="product-badge">Sale</span>
                      </div>

                      <div className="product-body">
                        <h3 className="product-title">{plant.name}</h3>
                        <p className="product-description">
                          {plant.description}
                        </p>
                        <p className="product-cost">{plant.cost}</p>
                        <button
                          type="button"
                          className={`product-button ${
                            isAdded ? 'added-to-cart' : ''
                          }`}
                          disabled={isAdded}
                          onClick={() => handleAddToCart(plant)}
                        >
                          {isAdded ? 'Added to Cart' : 'Add to Cart'}
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
      </main>
    </div>
  );
}

export default ProductList;
