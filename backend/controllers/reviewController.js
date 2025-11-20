const asyncHandler = require('express-async-handler');
const Review = require('../models/Review');
const Product = require('../models/Product');

// @desc    Get reviews for a product
// @route   GET /api/reviews/product/:productId
// @access  Public
const getProductReviews = asyncHandler(async (req, res) => {
  const reviews = await Review.find({ product: req.params.productId })
    .populate('user', 'username avatar')
    .sort({ createdAt: -1 });

  res.json(reviews);
});

// @desc    Create a review
// @route   POST /api/reviews
// @access  Private
const createReview = asyncHandler(async (req, res) => {
  const { product, rating, comment } = req.body;

  // Check if product exists
  const productExists = await Product.findById(product);

  if (!productExists) {
    res.status(404);
    throw new Error('Product not found');
  }

  // Check if user already reviewed this product
  const alreadyReviewed = await Review.findOne({
    user: req.user._id,
    product,
  });

  if (alreadyReviewed) {
    res.status(400);
    throw new Error('Product already reviewed');
  }

  const review = await Review.create({
    user: req.user._id,
    product,
    rating,
    comment,
  });

  // Update product ratings
  await updateProductRatings(product);

  const populatedReview = await Review.findById(review._id).populate(
    'user',
    'username avatar'
  );

  res.status(201).json(populatedReview);
});

// @desc    Update a review
// @route   PUT /api/reviews/:id
// @access  Private
const updateReview = asyncHandler(async (req, res) => {
  const review = await Review.findById(req.params.id);

  if (review) {
    // Check if review belongs to user
    if (review.user.toString() !== req.user._id.toString()) {
      res.status(403);
      throw new Error('Not authorized to update this review');
    }

    review.rating = req.body.rating || review.rating;
    review.comment = req.body.comment || review.comment;

    const updatedReview = await review.save();

    // Update product ratings
    await updateProductRatings(review.product);

    res.json(updatedReview);
  } else {
    res.status(404);
    throw new Error('Review not found');
  }
});

// @desc    Delete a review
// @route   DELETE /api/reviews/:id
// @access  Private
const deleteReview = asyncHandler(async (req, res) => {
  const review = await Review.findById(req.params.id);

  if (review) {
    // Check if review belongs to user or user is admin
    if (
      review.user.toString() !== req.user._id.toString() &&
      req.user.role !== 'admin'
    ) {
      res.status(403);
      throw new Error('Not authorized to delete this review');
    }

    const productId = review.product;
    await review.deleteOne();

    // Update product ratings
    await updateProductRatings(productId);

    res.json({ message: 'Review removed' });
  } else {
    res.status(404);
    throw new Error('Review not found');
  }
});

// Helper function to update product ratings
const updateProductRatings = async (productId) => {
  const reviews = await Review.find({ product: productId });

  const numReviews = reviews.length;
  const ratings =
    reviews.reduce((acc, review) => acc + review.rating, 0) / numReviews || 0;

  await Product.findByIdAndUpdate(productId, {
    ratings: ratings.toFixed(1),
    numReviews,
  });
};

module.exports = {
  getProductReviews,
  createReview,
  updateReview,
  deleteReview,
};
