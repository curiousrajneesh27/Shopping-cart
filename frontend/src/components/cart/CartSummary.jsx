import React from 'react';
import { formatCurrency } from '../../utils/helpers';
import './CartSummary.css';

const CartSummary = ({ cartItems, onCheckout }) => {
  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );
  const tax = subtotal * 0.1; // 10% tax
  const shipping = 10; // Fixed shipping
  const total = subtotal + tax + shipping;

  return (
    <div className="cart-summary">
      <h2>Order Summary</h2>
      <div className="summary-row">
        <span>Subtotal:</span>
        <span>{formatCurrency(subtotal)}</span>
      </div>
      <div className="summary-row">
        <span>Tax (10%):</span>
        <span>{formatCurrency(tax)}</span>
      </div>
      <div className="summary-row">
        <span>Shipping:</span>
        <span>{formatCurrency(shipping)}</span>
      </div>
      <hr />
      <div className="summary-row summary-total">
        <span>Total:</span>
        <span>{formatCurrency(total)}</span>
      </div>
      <button onClick={onCheckout} className="checkout-button">
        Proceed to Checkout
      </button>
    </div>
  );
};

export default CartSummary;
