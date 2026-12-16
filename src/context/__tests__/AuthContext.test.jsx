import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { vi, beforeEach, afterEach, test, expect } from 'vitest';
import { AuthProvider, useAuth } from '../AuthContext';

// Componente de apoyo: expone el contexto en pantalla para poder probarlo
// con botones y texto, igual que lo haría un componente real.
function ConsumidorDePrueba() {
  const { usuarioActivo, iniciarSesion, cerrarSesion } = useAuth();

  return (
    <div>
      <span data-testid="usuario">{usuarioActivo ? usuarioActivo.nombre : 'sin-sesion'}</span>
      <button onClick={() => iniciarSesion('recepcion', 'recepcion123').catch(() => {})}>login-valido</button>
      <button onClick={() => iniciarSesion('recepcion', 'clave-incorrecta').catch(() => {})}>login-invalido</button>
      <button onClick={cerrarSesion}>logout</button>
    </div>
  );
}

beforeEach(() => {
  sessionStorage.clear();
  global.fetch = vi.fn((url, opciones) => {
    const body = JSON.parse(opciones.body);
    if (url.toString().endsWith('/api/auth/login') && body.clave === 'recepcion123') {
      return Promise.resolve({
        ok: true,
        json: () => Promise.resolve({
          usuario: 'recepcion',
          nombre: 'Camila Vidal',
          rol: 'Recepcionista',
          modulos: ['inicio', 'citas'],
          token: 'token-falso',
          refreshToken: 'refresh-falso',
        }),
      });
    }
    return Promise.resolve({
      ok: false,
      status: 401,
      json: () => Promise.resolve({ message: 'Usuario o clave incorrectos' }),
    });
  });
});

afterEach(() => {
  vi.restoreAllMocks();
});

test('iniciarSesion con credenciales correctas guarda al usuario activo', async () => {
  render(
    <AuthProvider>
      <ConsumidorDePrueba />
    </AuthProvider>
  );

  expect(screen.getByTestId('usuario')).toHaveTextContent('sin-sesion');

  fireEvent.click(screen.getByText('login-valido'));

  await waitFor(() => expect(screen.getByTestId('usuario')).toHaveTextContent('Camila Vidal'));
  expect(sessionStorage.getItem('usuarioActivo')).not.toBeNull();
});

test('iniciarSesion con credenciales incorrectas no guarda ningún usuario', async () => {
  render(
    <AuthProvider>
      <ConsumidorDePrueba />
    </AuthProvider>
  );

  fireEvent.click(screen.getByText('login-invalido'));

  await waitFor(() => expect(sessionStorage.getItem('usuarioActivo')).toBeNull());
  expect(screen.getByTestId('usuario')).toHaveTextContent('sin-sesion');
});
