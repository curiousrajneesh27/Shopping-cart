import axios from '../../utils/axiosConfig';

// Get user profile
export const getUserProfile = async () => {
  const response = await axios.get('/users/profile');
  return response.data;
};

// Update user profile
export const updateUserProfile = async (userData) => {
  const response = await axios.put('/users/profile', userData);
  return response.data;
};

// Add address
export const addAddress = async (addressData) => {
  const response = await axios.post('/users/address', addressData);
  return response.data;
};

// Update address
export const updateAddress = async (addressId, addressData) => {
  const response = await axios.put(`/users/address/${addressId}`, addressData);
  return response.data;
};

// Delete address
export const deleteAddress = async (addressId) => {
  const response = await axios.delete(`/users/address/${addressId}`);
  return response.data;
};

// Get all users (Admin)
export const getAllUsers = async () => {
  const response = await axios.get('/users');
  return response.data;
};

// Delete user (Admin)
export const deleteUser = async (id) => {
  const response = await axios.delete(`/users/${id}`);
  return response.data;
};

// Update user (Admin)
export const updateUser = async (id, userData) => {
  const response = await axios.put(`/users/${id}`, userData);
  return response.data;
};
