import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const { user } = useAuth();

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Welcome to Your Shopping Dashboard</h1>
        <p>Hello {user?.firstName || user?.username}! Here's what you can do today.</p>
      </div>
      
      <div className="dashboard-grid">
        <Link to="/chatbot" className="dashboard-card">
          <span className="card-icon">🤖</span>
          <h3 className="card-title">Shopping Assistant</h3>
          <p className="card-description">
            Chat with our AI assistant to find products, get recommendations, 
            and get help with your shopping needs.
          </p>
        </Link>
        
        <Link to="/products" className="dashboard-card">
          <span className="card-icon">🛍️</span>
          <h3 className="card-title">Browse Products</h3>
          <p className="card-description">
            Explore our wide range of products across different categories. 
            Find the perfect items for your needs.
          </p>
        </Link>
        
        <Link to="/orders" className="dashboard-card">
          <span className="card-icon">📦</span>
          <h3 className="card-title">My Orders</h3>
          <p className="card-description">
            View your order history, track current orders, and manage your 
            shopping experience.
          </p>
        </Link>
        
        <div className="dashboard-card">
          <span className="card-icon">👤</span>
          <h3 className="card-title">Profile</h3>
          <p className="card-description">
            Manage your account information, update personal details, and 
            view your shopping preferences.
          </p>
        </div>
      </div>
      
      <div className="dashboard-stats">
        <div className="stat-card">
          <h4>Quick Stats</h4>
          <div className="stats-grid">
            <div className="stat-item">
              <span className="stat-number">0</span>
              <span className="stat-label">Orders</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">0</span>
              <span className="stat-label">Wishlist</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">0</span>
              <span className="stat-label">Reviews</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard; 