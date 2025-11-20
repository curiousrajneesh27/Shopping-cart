import React from 'react';
import { FaTrash } from 'react-icons/fa';
import { formatCurrency } from '../../utils/helpers';
import './CartItem.css';

const CartItem = ({ item, onUpdateQuantity, onRemove }) => {
  return (
    <div className="cart-item">
      <img src={item.image} alt={item.name} className="cart-item-image" />
      <div className="cart-item-details">
        <h3>{item.name}</h3>
        <p className="cart-item-price">{formatCurrency(item.price)}</p>
      </div>
      <div className="cart-item-quantity">
        <button onClick={() => onUpdateQuantity(item._id, item.quantity - 1)}>
          -
        </button>
        <span>{item.quantity}</span>
        <button onClick={() => onUpdateQuantity(item._id, item.quantity + 1)}>
          +
        </button>
      </div>
      <div className="cart-item-total">
        {formatCurrency(item.price * item.quantity)}
      </div>
      <button onClick={() => onRemove(item._id)} className="cart-item-remove">
        <FaTrash />
      </button>
    </div>
  );
};

export default CartItem;
