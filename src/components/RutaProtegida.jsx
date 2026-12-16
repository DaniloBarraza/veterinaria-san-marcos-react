import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function RutaProtegida({ modulo, children }) {
  const { usuarioActivo, sesionExpirada } = useAuth();

  if (!usuarioActivo) {
    return <Navigate to="/" replace state={{ sesionExpirada }} />;
  }

  if (modulo && !usuarioActivo.modulos.includes(modulo)) {
    return <Navigate to="/no-autorizado" replace />;
  }

  return children;
}

export default RutaProtegida;
