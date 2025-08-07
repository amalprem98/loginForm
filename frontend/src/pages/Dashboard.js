import React from 'react';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
  };

  return (
    <div className="container">
      <div className="dashboard">
        <h1>Welcome to Your Dashboard!</h1>
        <p>You have successfully logged in to the application.</p>
        
        <div className="user-info">
          <h3>User Information</h3>
          <p><strong>Email:</strong> {user?.email}</p>
          {user?.firstName && (
            <p><strong>Name:</strong> {user.firstName} {user.lastName}</p>
          )}
          <p><strong>User ID:</strong> {user?.id}</p>
        </div>

        <button 
          onClick={handleLogout}
          className="logout-button"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Dashboard;