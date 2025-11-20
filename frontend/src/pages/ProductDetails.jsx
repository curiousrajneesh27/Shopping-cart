import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { getProductById } from '../redux/slices/productSlice';
import { addToCart } from '../redux/slices/cartSlice';
import { FaStar } from 'react-icons/fa';
import { toast } from 'react-toastify';
import Loader from '../components/common/Loader';
import Message from '../components/common/Message';
import ProductReview from '../components/product/ProductReview';
import { formatCurrency } from '../utils/helpers';
import './ProductDetails.css';

const ProductDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { product, isLoading, isError, message } = useSelector(
    (state) => state.product
  );
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  useEffect(() => {
    dispatch(getProductById(id));
  }, [dispatch, id]);

  const handleAddToCart = () => {
    if (product.stock === 0) {
      toast.error('Product is out of stock');
      return;
    }

    dispatch(
      addToCart({
        _id: product._id,
        name: product.name,
        image: product.images[0]?.url,
        price: product.price,
        quantity,
        stock: product.stock,
      })
    );
    toast.success('Added to cart!');
  };

  if (isLoading) return <Loader />;
  if (isError) return <Message variant="danger">{message}</Message>;
  if (!product) return <Message variant="info">Product not found</Message>;

  return (
    <div className="container">
      <div className="product-details">
        <div className="product-images">
          <div className="main-image">
            <img
              src={product.images[selectedImage]?.url || '/placeholder.png'}
              alt={product.name}
            />
          </div>
          {product.images && product.images.length > 1 && (
            <div className="image-thumbnails">
              {product.images.map((image, index) => (
                <img
                  key={index}
                  src={image.url}
                  alt={`${product.name} ${index + 1}`}
                  onClick={() => setSelectedImage(index)}
                  className={selectedImage === index ? 'active' : ''}
                />
              ))}
            </div>
          )}
        </div>

        <div className="product-info-section">
          <h1>{product.name}</h1>
          <div className="product-rating">
            <FaStar color="#ffc107" />
            <span>
              {product.ratings} ({product.numReviews} reviews)
            </span>
          </div>
          <div className="product-price-tag">
            {formatCurrency(product.price)}
          </div>
          <p className="product-description">{product.description}</p>

          <div className="product-meta">
            <p>
              <strong>Category:</strong> {product.category?.name}
            </p>
            <p>
              <strong>Stock:</strong>{' '}
              {product.stock > 0 ? `${product.stock} available` : 'Out of stock'}
            </p>
          </div>

          <div className="quantity-selector">
            <label>Quantity:</label>
            <select
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
              disabled={product.stock === 0}
            >
              {[...Array(Math.min(product.stock, 10)).keys()].map((x) => (
                <option key={x + 1} value={x + 1}>
                  {x + 1}
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={handleAddToCart}
            className="add-to-cart-button"
            disabled={product.stock === 0}
          >
            {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
          </button>
        </div>
      </div>

      <ProductReview reviews={[]} onSubmitReview={() => {}} />
    </div>
  );
};

export default ProductDetails;
