import { createContext, useContext, useState } from 'react';
import { login as loginApi } from '../services/authService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [usuarioActivo, setUsuarioActivo] = useState(() => {
    const guardado = sessionStorage.getItem('usuarioActivo');
    return guardado ? JSON.parse(guardado) : null;
  });

  async function iniciarSesion(usuario, clave) {
    const respuesta = await loginApi(usuario, clave);

    if (!respuesta) {
      return null;
    }

    const sesion = {
      usuario: respuesta.usuario,
      nombre: respuesta.nombre,
      rol: respuesta.rol,
      modulos: respuesta.modulos,
      token: respuesta.token,
    };

    sessionStorage.setItem('usuarioActivo', JSON.stringify(sesion));
    setUsuarioActivo(sesion);

    return sesion;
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
