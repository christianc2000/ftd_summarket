import { BrowserRouter, Route, Routes } from 'react-router-dom';
import AppShell from './routes/AppShell';
import { AuthProvider } from './summarket/auth/AuthContext';
import SummarketRouter from './summarket/routes/SummarketRouter';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/summarket/*" element={<SummarketRouter />} />
          <Route path="*" element={<AppShell />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
