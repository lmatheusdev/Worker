import { useAuth } from '@/hooks/useAuth';
import { Navigate } from 'react-router-dom';

export const ProtectedRoute = ({ children, setorPermitido }) => {
  const { user } = useAuth();

  // Verifica se o usuário está autenticado
  if (!user) {
    return <Navigate to="/auth/login" replace />;
  }

  // Verifica se o usuário pertence ao setor permitido
  if (setorPermitido && user.setor !== setorPermitido) {
    return <Navigate to={`/${user.setor}`} replace />;
  }

  return children;

};