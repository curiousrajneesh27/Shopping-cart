import axios from '../utils/axiosConfig';

// Register user
export const register = async (userData) => {
  const response = await axios.post('/auth/register', userData);
  if (response.data) {
    localStorage.setItem('user', JSON.stringify(response.data));
  }
  return response.data;
};

// Login user
export const login = async (userData) => {
  const response = await axios.post('/auth/login', userData);
  if (response.data) {
    localStorage.setItem('user', JSON.stringify(response.data));
  }
  return response.data;
};

// Logout user
export const logout = () => {
  localStorage.removeItem('user');
};

// Get user profile
export const getProfile = async () => {
  const response = await axios.get('/auth/me');
  return response.data;
};
