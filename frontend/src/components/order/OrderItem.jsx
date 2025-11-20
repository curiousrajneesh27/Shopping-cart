import React from 'react';
import { Link } from 'react-router-dom';
import { formatCurrency, formatDate } from '../../utils/helpers';
import './OrderItem.css';

const OrderItem = ({ order }) => {
  return (
    <div className="order-item-card">
      <div className="order-item-header">
        <div>
          <strong>Order #{order._id.substring(0, 8)}</strong>
          <p className="order-date">{formatDate(order.createdAt)}</p>
        </div>
        <span className={`order-status status-${order.orderStatus}`}>
          {order.orderStatus.toUpperCase()}
        </span>
      </div>
      <div className="order-item-body">
        <p>
          <strong>Items:</strong> {order.orderItems.length}
        </p>
        <p>
          <strong>Total:</strong> {formatCurrency(order.totalAmount)}
        </p>
      </div>
      <Link to={`/orders/${order._id}`} className="view-order-button">
        View Details
      </Link>
    </div>
  );
};

export default OrderItem;
