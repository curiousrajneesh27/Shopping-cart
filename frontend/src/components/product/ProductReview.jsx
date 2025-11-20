import React, { useState } from 'react';
import { FaStar } from 'react-icons/fa';
import { formatDate } from '../../utils/helpers';
import './ProductReview.css';

const ProductReview = ({ reviews, onSubmitReview, userReview }) => {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [hover, setHover] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmitReview({ rating, comment });
    setComment('');
    setRating(5);
  };

  return (
    <div className="product-reviews">
      <h2>Customer Reviews</h2>

      {!userReview && (
        <div className="review-form">
          <h3>Write a Review</h3>
          <form onSubmit={handleSubmit}>
            <div className="rating-input">
              <label>Rating:</label>
              <div className="stars">
                {[...Array(5)].map((star, index) => {
                  const ratingValue = index + 1;
                  return (
                    <label key={index}>
                      <input
                        type="radio"
                        name="rating"
                        value={ratingValue}
                        onClick={() => setRating(ratingValue)}
                      />
                      <FaStar
                        className="star"
                        color={
                          ratingValue <= (hover || rating)
                            ? '#ffc107'
                            : '#e4e5e9'
                        }
                        size={30}
                        onMouseEnter={() => setHover(ratingValue)}
                        onMouseLeave={() => setHover(null)}
                      />
                    </label>
                  );
                })}
              </div>
            </div>

            <div className="form-group">
              <label>Comment:</label>
              <textarea
                rows="4"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary">
              Submit Review
            </button>
          </form>
        </div>
      )}

      <div className="reviews-list">
        {reviews && reviews.length > 0 ? (
          reviews.map((review) => (
            <div key={review._id} className="review-item">
              <div className="review-header">
                <strong>{review.user.username}</strong>
                <div className="review-rating">
                  {[...Array(5)].map((star, index) => (
                    <FaStar
                      key={index}
                      color={index < review.rating ? '#ffc107' : '#e4e5e9'}
                      size={16}
                    />
                  ))}
                </div>
              </div>
              <p className="review-comment">{review.comment}</p>
              <p className="review-date">{formatDate(review.createdAt)}</p>
            </div>
          ))
        ) : (
          <p>No reviews yet</p>
        )}
      </div>
    </div>
  );
};

export default ProductReview;
