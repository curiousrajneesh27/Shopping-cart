import React from 'react';
import ProductCard from './ProductCard';
import Loader from '../common/Loader';
import Message from '../common/Message';
import './ProductList.css';

const ProductList = ({ products, loading, error }) => {
  if (loading) {
    return <Loader />;
  }

  if (error) {
    return <Message variant="danger">{error}</Message>;
  }

  if (!products || products.length === 0) {
    return <Message variant="info">No products found</Message>;
  }

  return (
    <div className="product-list">
      {products.map((product) => (
        <ProductCard key={product._id} product={product} />
      ))}
    </div>
  );
};

export default ProductList;
