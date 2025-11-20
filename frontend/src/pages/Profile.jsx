import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import './Profile.css';

const Profile = () => {
  const { user } = useSelector((state) => state.auth);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    username: user?.username || '',
    email: user?.email || '',
    phone: user?.phone || '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Update profile logic here
    setIsEditing(false);
  };

  return (
    <div className="container">
      <div className="profile-container">
        <h1>My Profile</h1>
        <div className="profile-card">
          {!isEditing ? (
            <>
              <div className="profile-info">
                <div className="info-row">
                  <strong>Username:</strong>
                  <span>{user?.username}</span>
                </div>
                <div className="info-row">
                  <strong>Email:</strong>
                  <span>{user?.email}</span>
                </div>
                <div className="info-row">
                  <strong>Phone:</strong>
                  <span>{user?.phone || 'Not provided'}</span>
                </div>
                <div className="info-row">
                  <strong>Role:</strong>
                  <span className="role-badge">{user?.role}</span>
                </div>
              </div>
              <button
                onClick={() => setIsEditing(true)}
                className="edit-button"
              >
                Edit Profile
              </button>
            </>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Username</label>
                <input
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label>Phone</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>
              <div className="button-group">
                <button type="submit" className="save-button">
                  Save Changes
                </button>
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="cancel-button"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
