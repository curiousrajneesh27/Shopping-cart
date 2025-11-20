import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { createOrder, reset } from '../redux/slices/orderSlice';
import { clearCart } from '../redux/slices/cartSlice';
import { toast } from 'react-toastify';
import Message from '../components/common/Message';
import Loader from '../components/common/Loader';
import './Checkout.css';

const Checkout = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { cartItems } = useSelector((state) => state.cart);
  const { isLoading, isSuccess, isError, message } = useSelector(
    (state) => state.order
  );

  const [shippingAddress, setShippingAddress] = useState({
    street: '',
    city: '',
    state: '',
    zipCode: '',
    country: '',
    phone: '',
  });

  const handleChange = (e) => {
    setShippingAddress({
      ...shippingAddress,
      [e.target.name]: e.target.value,
    });
  };

  const calculateTotal = () => {
    const subtotal = cartItems.reduce(
      (acc, item) => acc + item.price * item.quantity,
      0
    );
    const tax = subtotal * 0.1;
    const shipping = 10;
    return subtotal + tax + shipping;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const orderItems = cartItems.map((item) => ({
      product: item._id,
      name: item.name,
      quantity: item.quantity,
      image: item.image,
      price: item.price,
    }));

    const orderData = {
      orderItems,
      shippingAddress,
      totalAmount: calculateTotal(),
    };

    dispatch(createOrder(orderData));
  };

  React.useEffect(() => {
    if (isSuccess) {
      toast.success('Order placed successfully!');
      dispatch(clearCart());
      dispatch(reset());
      navigate('/orders');
    }

    if (isError) {
      toast.error(message);
      dispatch(reset());
    }
  }, [isSuccess, isError, message, dispatch, navigate]);

  if (cartItems.length === 0) {
    return (
      <div className="container">
        <Message variant="info">Your cart is empty</Message>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>Checkout</h1>
      {isLoading && <Loader />}
      <div className="checkout-layout">
        <form onSubmit={handleSubmit} className="checkout-form">
          <h2>Shipping Address</h2>
          <div className="form-group">
            <label>Street Address</label>
            <input
              type="text"
              name="street"
              value={shippingAddress.street}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>City</label>
              <input
                type="text"
                name="city"
                value={shippingAddress.city}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label>State</label>
              <input
                type="text"
                name="state"
                value={shippingAddress.state}
                onChange={handleChange}
                required
              />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Zip Code</label>
              <input
                type="text"
                name="zipCode"
                value={shippingAddress.zipCode}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Country</label>
              <input
                type="text"
                name="country"
                value={shippingAddress.country}
                onChange={handleChange}
                required
              />
            </div>
          </div>
          <div className="form-group">
            <label>Phone Number</label>
            <input
              type="tel"
              name="phone"
              value={shippingAddress.phone}
              onChange={handleChange}
              required
            />
          </div>
          <button type="submit" className="place-order-button">
            Place Order
          </button>
        </form>

        <div className="order-summary-checkout">
          <h2>Order Summary</h2>
          {cartItems.map((item) => (
            <div key={item._id} className="summary-item">
              <span>
                {item.name} x {item.quantity}
              </span>
              <span>${(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
          <hr />
          <div className="summary-total">
            <strong>Total:</strong>
            <strong>${calculateTotal().toFixed(2)}</strong>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
