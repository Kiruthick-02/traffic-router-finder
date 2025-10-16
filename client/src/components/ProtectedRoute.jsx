import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import useAuth from '../hooks/useAuth';

const ProtectedRoute = () => {
  // Get both the user and the loading state from the context
  const { user, loading } = useAuth();

  // --- THIS IS THE CRITICAL FIX ---
  // 1. First, check if we are in the initial loading state.
  if (loading) {
    // While we're checking for a token, render nothing or a loading spinner.
    // This prevents the redirect from happening prematurely.
    return <div className="text-center p-10">Authenticating...</div>;
  }

  // 2. After loading is false, THEN check if a user exists.
  if (!user) {
    // If loading is done and there's still no user, it's safe to redirect.
    return <Navigate to="/login" replace />;
  }

  // 3. If loading is done and a user exists, render the requested page.
  return <Outlet />;
};

export default ProtectedRoute;