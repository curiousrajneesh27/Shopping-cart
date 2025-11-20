import React from 'react';
import { formatCurrency, formatDate } from '../../utils/helpers';
import './OrderSummary.css';

const OrderSummary = ({ order }) => {
  return (
    <div className="order-summary-details">
      <div className="order-info-grid">
        <div>
          <strong>Order ID:</strong>
          <p>{order._id}</p>
        </div>
        <div>
          <strong>Order Date:</strong>
          <p>{formatDate(order.createdAt)}</p>
        </div>
        <div>
          <strong>Status:</strong>
          <p className={`status status-${order.orderStatus}`}>
            {order.orderStatus.toUpperCase()}
          </p>
        </div>
        <div>
          <strong>Total Amount:</strong>
          <p className="total-amount">{formatCurrency(order.totalAmount)}</p>
        </div>
      </div>

      <div className="shipping-address">
        <h3>Shipping Address</h3>
        <p>{order.shippingAddress.street}</p>
        <p>
          {order.shippingAddress.city}, {order.shippingAddress.state}{' '}
          {order.shippingAddress.zipCode}
        </p>
        <p>{order.shippingAddress.country}</p>
        <p>Phone: {order.shippingAddress.phone}</p>
      </div>

      <div className="order-items">
        <h3>Order Items</h3>
        {order.orderItems.map((item) => (
          <div key={item._id} className="order-item-row">
            <img src={item.image} alt={item.name} />
            <div className="item-details">
              <h4>{item.name}</h4>
              <p>
                {formatCurrency(item.price)} x {item.quantity}
              </p>
            </div>
            <div className="item-total">
              {formatCurrency(item.price * item.quantity)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrderSummary;
