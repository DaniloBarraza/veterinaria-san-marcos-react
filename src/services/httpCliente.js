import { API_BASE_URL } from '../config/api';
import { notificarSesionExpirada } from './sessionEvents';

function obtenerSesion() {
  const guardado = sessionStorage.getItem('usuarioActivo');
  return guardado ? JSON.parse(guardado) : null;
}

function guardarSesion(sesion) {
  sessionStorage.setItem('usuarioActivo', JSON.stringify(sesion));
}

async function refrescarToken(sesion) {
  const res = await fetch(`${API_BASE_URL}/api/auth/refresh`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ refreshToken: sesion.refreshToken }),
  });
  if (!res.ok) return null;
  return res.json();
}

async function extraerMensajeError(res) {
  try {
    const body = await res.json();
    return body.message || 'Ocurrió un error inesperado.';
  } catch {
    return 'Ocurrió un error inesperado.';
  }
}

// Wrapper usado por todos los servicios autenticados: agrega el token, y si el
// backend responde 401 intenta renovar la sesión una vez con el refresh token
// antes de darse por vencido y avisarle al resto de la app que la sesión expiró.
export async function fetchAutenticado(path, opciones = {}) {
  const sesion = obtenerSesion();
  const headers = {
    ...(opciones.headers || {}),
    ...(sesion?.token ? { Authorization: `Bearer ${sesion.token}` } : {}),
  };

  let res = await fetch(`${API_BASE_URL}${path}`, { ...opciones, headers });

  if (res.status === 401 && sesion?.refreshToken) {
    const renovado = await refrescarToken(sesion);
    if (renovado) {
      const nuevaSesion = { ...sesion, token: renovado.token, refreshToken: renovado.refreshToken };
      guardarSesion(nuevaSesion);
      res = await fetch(`${API_BASE_URL}${path}`, {
        ...opciones,
        headers: { ...(opciones.headers || {}), Authorization: `Bearer ${renovado.token}` },
      });
    }
  }

  if (res.status === 401) {
    notificarSesionExpirada();
    throw new Error('Tu sesión expiró, inicia sesión de nuevo.');
  }

  if (!res.ok) {
    throw new Error(await extraerMensajeError(res));
  }

  return res;
}
