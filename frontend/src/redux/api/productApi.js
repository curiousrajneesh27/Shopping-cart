import axios from '../../utils/axiosConfig';

// Get all products
export const getProducts = async (params = {}) => {
  const { keyword, category, pageNumber } = params;
  const response = await axios.get('/products', {
    params: { keyword, category, pageNumber },
  });
  return response.data;
};

// Get product by ID
export const getProductById = async (id) => {
  const response = await axios.get(`/products/${id}`);
  return response.data;
};

// Get top products
export const getTopProducts = async () => {
  const response = await axios.get('/products/top');
  return response.data;
};

// Get featured products
export const getFeaturedProducts = async () => {
  const response = await axios.get('/products/featured');
  return response.data;
};

// Create product (Admin)
export const createProduct = async (productData) => {
  const response = await axios.post('/products', productData);
  return response.data;
};

// Update product (Admin)
export const updateProduct = async (id, productData) => {
  const response = await axios.put(`/products/${id}`, productData);
  return response.data;
};

// Delete product (Admin)
export const deleteProduct = async (id) => {
  const response = await axios.delete(`/products/${id}`);
  return response.data;
};
