import React, { useState } from 'react';
import { FaSearch } from 'react-icons/fa';
import './ProductFilter.css';

const ProductFilter = ({ onSearch, onCategoryChange, categories }) => {
  const [keyword, setKeyword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(keyword);
  };

  return (
    <div className="product-filter">
      <form onSubmit={handleSubmit} className="search-form">
        <input
          type="text"
          placeholder="Search products..."
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          className="search-input"
        />
        <button type="submit" className="search-button">
          <FaSearch />
        </button>
      </form>

      {categories && categories.length > 0 && (
        <div className="category-filter">
          <label>Category:</label>
          <select onChange={(e) => onCategoryChange(e.target.value)}>
            <option value="">All Categories</option>
            {categories.map((category) => (
              <option key={category._id} value={category._id}>
                {category.name}
              </option>
            ))}
          </select>
        </div>
      )}
    </div>
  );
};

export default ProductFilter;
