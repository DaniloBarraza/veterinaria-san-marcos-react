import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function RutaProtegida({ modulo, children }) {
  const { usuarioActivo } = useAuth();

  if (!usuarioActivo) {
    return <Navigate to="/" replace />;
  }

  if (modulo && !usuarioActivo.modulos.includes(modulo)) {
    return <Navigate to="/inicio" replace />;
  }

  return children;
}

export default RutaProtegida;
