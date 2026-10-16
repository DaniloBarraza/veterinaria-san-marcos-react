import { createContext, useContext, useState } from 'react';
import USUARIOS from '../data/usuarios';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [usuarioActivo, setUsuarioActivo] = useState(() => {
    const guardado = sessionStorage.getItem('usuarioActivo');
    return guardado ? JSON.parse(guardado) : null;
  });

  function iniciarSesion(usuario, clave) {
    const encontrado = USUARIOS.find(
      (u) => u.usuario === usuario && u.clave === clave
    );

    if (encontrado) {
      sessionStorage.setItem('usuarioActivo', JSON.stringify(encontrado));
      setUsuarioActivo(encontrado);
    }

    return encontrado || null;
  }

  function cerrarSesion() {
    sessionStorage.removeItem('usuarioActivo');
    setUsuarioActivo(null);
  }

  return (
    <AuthContext.Provider value={{ usuarioActivo, iniciarSesion, cerrarSesion }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
