import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from './useAuth'; // Our mock auth hook

/**
 * Checks if a user is authorized for a page.
 * @param {object} props
 * @param {React.ReactNode} props.children - The page to render.
 * @param {string[]} props.allowedRoles - List of roles that can see this page (e.g., ['DO']).
 */
const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return <div>Loading...</div>; // Or a spinner component
  }

  if (!user) {
    // User is not logged in
    return <Navigate to="/login" replace />;
  }

  // Check if user has at least one of the allowed roles
  const userRoles = user.roles || [];
  const isAuthorized = userRoles.some(role => allowedRoles.includes(role));

  if (!isAuthorized) {
    // User is logged in, but not authorized
    return <Navigate to="/access-denied" replace />;
  }

  // User is logged in and authorized
  return children;
};

export default ProtectedRoute;