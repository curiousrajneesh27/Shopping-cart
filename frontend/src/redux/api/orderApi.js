import axios from '../../utils/axiosConfig';

// Create new order
export const createOrder = async (orderData) => {
  const response = await axios.post('/orders', orderData);
  return response.data;
};

// Get order by ID
export const getOrderById = async (id) => {
  const response = await axios.get(`/orders/${id}`);
  return response.data;
};

// Get my orders
export const getMyOrders = async () => {
  const response = await axios.get('/orders/myorders');
  return response.data;
};

// Get all orders (Admin)
export const getAllOrders = async () => {
  const response = await axios.get('/orders');
  return response.data;
};

// Update order status (Admin)
export const updateOrderStatus = async (id, status) => {
  const response = await axios.put(`/orders/${id}/status`, { orderStatus: status });
  return response.data;
};

// Cancel order
export const cancelOrder = async (id) => {
  const response = await axios.put(`/orders/${id}/cancel`);
  return response.data;
};
