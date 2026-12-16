import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { login as loginApi, refrescarToken as refrescarTokenApi, cerrarSesionApi } from '../services/authService';
import { registrarManejadorSesionExpirada } from '../services/sessionEvents';
import { estaExpirado } from '../utils/jwt';

const AuthContext = createContext(null);

function leerSesionGuardada() {
  const guardado = sessionStorage.getItem('usuarioActivo');
  return guardado ? JSON.parse(guardado) : null;
}

export function AuthProvider({ children }) {
  const [usuarioActivo, setUsuarioActivo] = useState(leerSesionGuardada);
  const [sesionExpirada, setSesionExpirada] = useState(false);

  const cerrarSesion = useCallback(() => {
    const sesion = leerSesionGuardada();
    sessionStorage.removeItem('usuarioActivo');
    setUsuarioActivo(null);
    if (sesion?.refreshToken) cerrarSesionApi(sesion.refreshToken);
  }, []);

  useEffect(() => {
    registrarManejadorSesionExpirada(() => {
      setSesionExpirada(true);
      cerrarSesion();
    });
  }, [cerrarSesion]);

  // Al cargar la app (F5, nueva pestaña), si el access token ya venció intenta
  // renovarlo con el refresh token guardado; si no hay o también falló, cierra sesión.
  useEffect(() => {
    const sesion = leerSesionGuardada();
    if (!sesion || !estaExpirado(sesion.token)) return;

    refrescarTokenApi(sesion.refreshToken)
      .then((renovado) => {
        if (!renovado) {
          cerrarSesion();
          return;
        }
        const nuevaSesion = { ...sesion, token: renovado.token, refreshToken: renovado.refreshToken };
        sessionStorage.setItem('usuarioActivo', JSON.stringify(nuevaSesion));
        setUsuarioActivo(nuevaSesion);
      })
      .catch(() => cerrarSesion());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function iniciarSesion(usuario, clave) {
    const respuesta = await loginApi(usuario, clave);

    const sesion = {
      usuario: respuesta.usuario,
      nombre: respuesta.nombre,
      rol: respuesta.rol,
      modulos: respuesta.modulos,
      token: respuesta.token,
      refreshToken: respuesta.refreshToken,
    };

    sessionStorage.setItem('usuarioActivo', JSON.stringify(sesion));
    setSesionExpirada(false);
    setUsuarioActivo(sesion);

    return sesion;
  }

  return (
    <AuthContext.Provider value={{ usuarioActivo, iniciarSesion, cerrarSesion, sesionExpirada }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
