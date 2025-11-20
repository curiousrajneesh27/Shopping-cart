import React from 'react';
import { Link } from 'react-router-dom';
import { FaStar } from 'react-icons/fa';
import { formatCurrency } from '../../utils/helpers';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  return (
    <div className="product-card">
      <Link to={`/products/${product._id}`}>
        <div className="product-image">
          <img
            src={product.images[0]?.url || '/placeholder.png'}
            alt={product.name}
          />
          {product.stock === 0 && (
            <div className="out-of-stock">Out of Stock</div>
          )}
        </div>
        <div className="product-info">
          <h3 className="product-name">{product.name}</h3>
          <div className="product-rating">
            <FaStar color="#ffc107" />
            <span>{product.ratings} ({product.numReviews} reviews)</span>
          </div>
          <div className="product-price">{formatCurrency(product.price)}</div>
        </div>
      </Link>
    </div>
  );
};

export default ProductCard;
