import React from 'react';
import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

let i = 0;

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  // Check if user has admin privileges
  if (user && !['ROLE_ADMIN', 'ROLE_STAFF'].includes(user.role)) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;