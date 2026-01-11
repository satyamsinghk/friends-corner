import { useContext } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import AuthContext from '../context/AuthContext';

const ProtectedRoute = () => {
  const { user, loading } = useContext(AuthContext);

  if (loading) {
    return <div className="loading-spinner">Loading...</div>; // You might want a better spinner here
  }

  return user ? <Outlet /> : <Navigate to="/login" />;
};

export default ProtectedRoute;
