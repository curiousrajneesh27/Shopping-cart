import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { getFeaturedProducts } from '../redux/slices/productSlice';
import ProductList from '../components/product/ProductList';
import Loader from '../components/common/Loader';
import './Home.css';

const Home = () => {
  const dispatch = useDispatch();
  const { featuredProducts, isLoading } = useSelector((state) => state.product);

  useEffect(() => {
    dispatch(getFeaturedProducts());
  }, [dispatch]);

  return (
    <div className="home">
      <div className="hero-section">
        <div className="container">
          <h1>Welcome to E-Shop</h1>
          <p>Discover amazing products at great prices</p>
          <Link to="/products" className="cta-button">
            Shop Now
          </Link>
        </div>
      </div>

      <div className="container">
        <section className="featured-products">
          <h2>Featured Products</h2>
          {isLoading ? (
            <Loader />
          ) : (
            <ProductList products={featuredProducts} />
          )}
        </section>
      </div>
    </div>
  );
};

export default Home;
