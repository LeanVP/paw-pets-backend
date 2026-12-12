import { Navigate, Outlet } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import { ROLES_PANEL } from '../utils/roles';

export default function RutaAdmin({ roles = ['admin'] }) {
  const { usuario } = useAuth();
  if (!usuario) return <Navigate to="/login" replace />;
  if (roles.includes(usuario.rol)) return <Outlet />;
  return <Navigate to={ROLES_PANEL.includes(usuario.rol) ? '/admin' : '/'} replace />;
}
