import React from 'react';
import { useSelector } from 'react-redux';

function Navbar({ activeView, onNavigate }) {
  const cartItems = useSelector((state) => state.cart.items);
  const totalCartCount = cartItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <button
          type="button"
          className="navbar-brand"
          onClick={() => onNavigate('landing')}
        >
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 36 36" width="32" height="32">
              <circle cx="18" cy="18" r="17" fill="#ffffff" fillOpacity="0.16" />
              <path
                d="M18 28 V14 M18 18 C12 18 9 13 11 8 C16 8 19 12 18 18 Z M18 16 C23 16 27 12 25 7 C20 7 17 11 18 16 Z"
                fill="#e8f5e9"
                stroke="#ffffff"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span className="brand-text">
            <span className="brand-title">Paradise Nursery</span>
            <span className="brand-tagline">Where Green Meets Serenity</span>
          </span>
        </button>

        <nav className="navbar-nav" aria-label="Primary">
          <ul className="navbar-links">
            <li>
              <button
                type="button"
                className="nav-link-btn"
                aria-current={activeView === 'landing' ? 'page' : undefined}
                onClick={() => onNavigate('landing')}
              >
                Home
              </button>
            </li>
            <li>
              <button
                type="button"
                className="nav-link-btn"
                aria-current={activeView === 'products' ? 'page' : undefined}
                onClick={() => onNavigate('products')}
              >
                Plants
              </button>
            </li>
            <li>
              <button
                type="button"
                className="nav-link-btn nav-cart-btn"
                aria-current={activeView === 'cart' ? 'page' : undefined}
                aria-label={`Shopping Cart, ${totalCartCount} items`}
                onClick={() => onNavigate('cart')}
              >
                <svg
                  className="cart-icon"
                  viewBox="0 0 24 24"
                  width="24"
                  height="24"
                  aria-hidden="true"
                >
                  <path
                    fill="currentColor"
                    d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zm10 0c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2zM7.16 14.26l.03-.12L8.1 12h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49A1 1 0 0 0 20 3H5.21l-.94-2H1v2h2l3.6 7.59-1.35 2.44C4.52 14.37 5.48 16 7 16h12v-2H7.42c-.14 0-.25-.11-.26-.24z"
                  />
                </svg>
                <span>Cart</span>
                <span className="cart-quantity-badge">{totalCartCount}</span>
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
