import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const AdminRoute = ({ children }) => {
  const location = useLocation();
  const { isAuthenticated, isAdmin, isDentista, isReady } = useAuth();

  if (!isReady) {
    return null;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  if (!isAdmin && !isDentista) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default AdminRoute;
