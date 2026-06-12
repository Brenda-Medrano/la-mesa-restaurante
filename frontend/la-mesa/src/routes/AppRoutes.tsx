import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute';
import LandingPage from '../pages/LandingPage';
import LoginPage from '../pages/LoginPage';
import NotFoundPage from '../pages/NotFoundPage';
import DashboardPage from '../pages/DashboardPage';
import ProductosPage from '../pages/admin/ProductosPage';
import PedidosPage from '../pages/admin/PedidosPage';
import UsuariosPage from '../pages/admin/UsuariosPage';
import MenuPage from '../pages/user/MenuPage';
import MisPedidosPage from '../pages/user/MisPedidosPage';
import { useAuth } from '../context/AuthContext';

const AppRoutes = () => {
  const { user } = useAuth();

  return (
    <Routes>
      {/* Públicas */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={user ? <Navigate to="/dashboard" replace /> : <LoginPage />} />

      {/* Protegidas (cualquier usuario autenticado) */}
      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/menu" element={<MenuPage />} />
        <Route path="/mis-pedidos" element={<MisPedidosPage />} />
      </Route>

      {/* Solo admin */}
      <Route element={<ProtectedRoute requireAdmin />}>
        <Route path="/admin/productos" element={<ProductosPage />} />
        <Route path="/admin/pedidos" element={<PedidosPage />} />
        <Route path="/admin/usuarios" element={<UsuariosPage />} />
      </Route>

      {/* 404 */}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
};

export default AppRoutes;
