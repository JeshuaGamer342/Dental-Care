import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const PacienteRoute = ({ children }) => {
  const location = useLocation();
  const { isAuthenticated, currentUser, isReady } = useAuth();

  if (!isReady) {
    return null;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  if (currentUser?.role !== 'paciente') {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default PacienteRoute;
