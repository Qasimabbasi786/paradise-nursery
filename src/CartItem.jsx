import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice.jsx';
import { parseUnitCost } from './data/plantsData.js';
import Navbar from './Navbar.jsx';
import './CartItem.css';

function CartItem({ onContinueShopping, onNavigate }) {
  const dispatch = useDispatch();
  const cart = useSelector((state) => state.cart.items);
  const [checkoutNotice, setCheckoutNotice] = useState(false);

  const calculateTotalAmount = () =>
    cart
      .reduce(
        (total, item) => total + parseUnitCost(item.cost) * item.quantity,
        0
      )
      .toFixed(2);

  const calculateTotalCost = (item) =>
    (parseUnitCost(item.cost) * item.quantity).toFixed(2);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleIncrement = (item) => {
    dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }));
  };

  const handleDecrement = (item) => {
    if (item.quantity > 1) {
      dispatch(
        updateQuantity({ name: item.name, quantity: item.quantity - 1 })
      );
    } else {
      dispatch(removeItem(item.name));
    }
  };

  const handleRemove = (item) => {
    dispatch(removeItem(item.name));
  };

  const handleContinueShopping = (e) => {
    if (onContinueShopping) {
      onContinueShopping(e);
    } else if (onNavigate) {
      onNavigate('products');
    }
  };

  const handleCheckoutShopping = () => {
    setCheckoutNotice(true);
  };

  return (
    <div className="cart-page">
      <Navbar activeView="cart" onNavigate={onNavigate} />

      <main className="cart-container" id="cart-content">
        <div className="cart-summary-header">
          <h1>Shopping Cart</h1>
          <p className="total-cart-amount">
            Total Cart Amount: <strong>${calculateTotalAmount()}</strong>
          </p>
          <p className="total-cart-count">
            Total Plants in Cart: <strong>{totalItems}</strong>
          </p>
        </div>

        {checkoutNotice && (
          <div className="checkout-banner" role="status" aria-live="polite">
            <strong>Coming Soon:</strong> Online checkout functionality will be
            available shortly. Thank you for shopping with Paradise Nursery!
          </div>
        )}

        {cart.length === 0 ? (
          <div className="empty-cart-card">
            <p>Your shopping cart is currently empty.</p>
            <button
              type="button"
              className="get-started-button"
              onClick={handleContinueShopping}
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <ul className="cart-items-list" role="list">
            {cart.map((item) => (
              <li className="cart-item" key={item.name}>
                <img
                  className="cart-item-image"
                  src={item.image}
                  alt={item.name}
                  width="180"
                  height="135"
                />
                <div className="cart-item-details">
                  <h2 className="cart-item-name">{item.name}</h2>
                  <p className="cart-item-cost">Unit Price: {item.cost}</p>

                  <div className="cart-item-quantity">
                    <button
                      type="button"
                      className="cart-item-button cart-item-button-dec"
                      aria-label={`Decrease quantity of ${item.name}`}
                      onClick={() => handleDecrement(item)}
                    >
                      -
                    </button>
                    <span className="cart-item-quantity-value">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      className="cart-item-button cart-item-button-inc"
                      aria-label={`Increase quantity of ${item.name}`}
                      onClick={() => handleIncrement(item)}
                    >
                      +
                    </button>
                  </div>

                  <p className="cart-item-total">
                    Subtotal: ${calculateTotalCost(item)}
                  </p>

                  <button
                    type="button"
                    className="cart-item-delete"
                    aria-label={`Delete ${item.name} from cart`}
                    onClick={() => handleRemove(item)}
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}

        {cart.length > 0 && (
          <div className="continue-shopping-btn">
            <button
              type="button"
              className="get-started-button"
              onClick={handleContinueShopping}
            >
              Continue Shopping
            </button>
            <button
              type="button"
              className="get-started-button checkout-button"
              onClick={handleCheckoutShopping}
            >
              Checkout
            </button>
          </div>
        )}
      </main>
    </div>
  );
}

export default CartItem;
