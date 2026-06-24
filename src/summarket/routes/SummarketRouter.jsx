import { Navigate, Route, Routes } from 'react-router-dom';
import GuestRoute from '../auth/GuestRoute';
import ProtectedRoute from '../auth/ProtectedRoute';
import SummarketMainLayout from '../layouts/SummarketMainLayout';
import SummarketLoginPage from '../pages/SummarketLoginPage';
import { summarketAppRoutes, summarketDefaultPath } from './summarketRoutes';

export default function SummarketRouter() {
  return (
    <Routes>
      <Route
        path="login"
        element={
          <GuestRoute>
            <SummarketLoginPage />
          </GuestRoute>
        }
      />
      <Route
        element={
          <ProtectedRoute>
            <SummarketMainLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to={summarketDefaultPath} replace />} />
        {summarketAppRoutes.map(({ path, Component }) => (
          <Route key={path} path={path} element={<Component />} />
        ))}
      </Route>
      <Route path="*" element={<Navigate to="login" replace />} />
    </Routes>
  );
}
