import { Navigate, useLocation } from 'react-router-dom';
import PageLoader from '../../routes/PageLoader';
import { useAuth } from './AuthContext';

export default function GuestRoute({ children }) {
  const { isAuthenticated, loading, sessionChecked } = useAuth();
  const location = useLocation();

  if (!sessionChecked || loading) {
    return <PageLoader />;
  }

  if (isAuthenticated) {
    const redirectTo = location.state?.from ?? '/summarket/dashboard';
    return <Navigate to={redirectTo} replace />;
  }

  return children;
}
