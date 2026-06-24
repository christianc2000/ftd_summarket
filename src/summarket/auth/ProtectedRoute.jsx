import { Navigate, useLocation } from 'react-router-dom';
import PageLoader from '../../routes/PageLoader';
import { useAuth } from './AuthContext';
import { hasAnyStoredToken } from './sessionStorage';

export default function ProtectedRoute({ children }) {
  const { isAuthenticated, loading, sessionChecked } = useAuth();
  const location = useLocation();

  if (!sessionChecked || loading) {
    return <PageLoader />;
  }

  if (!hasAnyStoredToken() || !isAuthenticated) {
    return <Navigate to="/summarket/login" replace state={{ from: location.pathname }} />;
  }

  return children;
}
