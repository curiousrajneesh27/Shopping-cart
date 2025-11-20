import React from 'react';
import { Link } from 'react-router-dom';
import { FaBox, FaShoppingCart, FaUsers } from 'react-icons/fa';
import './Dashboard.css';

const Dashboard = () => {
  return (
    <div className="container">
      <h1>Admin Dashboard</h1>
      <div className="dashboard-grid">
        <Link to="/admin/products" className="dashboard-card">
          <FaBox size={50} />
          <h3>Products</h3>
          <p>Manage products</p>
        </Link>
        <Link to="/admin/orders" className="dashboard-card">
          <FaShoppingCart size={50} />
          <h3>Orders</h3>
          <p>Manage orders</p>
        </Link>
        <Link to="/admin/users" className="dashboard-card">
          <FaUsers size={50} />
          <h3>Users</h3>
          <p>Manage users</p>
        </Link>
      </div>
    </div>
  );
};

export default Dashboard;
