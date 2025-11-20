import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getMyOrders } from '../redux/slices/orderSlice';
import OrderItem from '../components/order/OrderItem';
import Loader from '../components/common/Loader';
import Message from '../components/common/Message';
import './Orders.css';

const Orders = () => {
  const dispatch = useDispatch();
  const { orders, isLoading, isError, message } = useSelector(
    (state) => state.order
  );

  useEffect(() => {
    dispatch(getMyOrders());
  }, [dispatch]);

  if (isLoading) return <Loader />;
  if (isError) return <Message variant="danger">{message}</Message>;

  return (
    <div className="container">
      <h1>My Orders</h1>
      {orders && orders.length > 0 ? (
        <div className="orders-list">
          {orders.map((order) => (
            <OrderItem key={order._id} order={order} />
          ))}
        </div>
      ) : (
        <Message variant="info">You have no orders yet</Message>
      )}
    </div>
  );
};

export default Orders;
