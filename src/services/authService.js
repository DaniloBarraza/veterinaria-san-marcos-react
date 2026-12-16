import { API_BASE_URL } from '../config/api';

const API_URL = `${API_BASE_URL}/api/auth`;

async function extraerMensaje(res, fallback) {
  try {
    const body = await res.json();
    return body.message || fallback;
  } catch {
    return fallback;
  }
}

export async function login(usuario, clave) {
  const res = await fetch(`${API_URL}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ usuario, clave }),
  });

  if (!res.ok) {
    throw new Error(await extraerMensaje(res, 'No se pudo iniciar sesión.'));
  }
  return res.json();
}

export async function refrescarToken(refreshToken) {
  const res = await fetch(`${API_URL}/refresh`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ refreshToken }),
  });
  if (!res.ok) return null;
  return res.json();
}

export async function cerrarSesionApi(refreshToken) {
  if (!refreshToken) return;
  try {
    await fetch(`${API_URL}/logout`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refreshToken }),
    });
  } catch {
    // el logout en el backend es best-effort: si falla la red, igual cerramos la sesión local
  }
}
