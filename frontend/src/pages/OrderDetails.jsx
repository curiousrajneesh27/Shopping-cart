import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { getOrderById, cancelOrder } from '../redux/slices/orderSlice';
import { toast } from 'react-toastify';
import OrderSummary from '../components/order/OrderSummary';
import Loader from '../components/common/Loader';
import Message from '../components/common/Message';
import './OrderDetails.css';

const OrderDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { order, isLoading, isError, message } = useSelector(
    (state) => state.order
  );

  useEffect(() => {
    dispatch(getOrderById(id));
  }, [dispatch, id]);

  const handleCancelOrder = () => {
    if (window.confirm('Are you sure you want to cancel this order?')) {
      dispatch(cancelOrder(id));
      toast.success('Order cancelled successfully');
    }
  };

  if (isLoading) return <Loader />;
  if (isError) return <Message variant="danger">{message}</Message>;
  if (!order) return <Message variant="info">Order not found</Message>;

  return (
    <div className="container">
      <h1>Order Details</h1>
      <OrderSummary order={order} />
      {order.orderStatus !== 'delivered' &&
        order.orderStatus !== 'cancelled' && (
          <button onClick={handleCancelOrder} className="cancel-order-button">
            Cancel Order
          </button>
        )}
    </div>
  );
};

export default OrderDetails;
