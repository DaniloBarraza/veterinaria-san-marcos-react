import { render, screen, fireEvent } from '@testing-library/react';
import { AuthProvider, useAuth } from '../AuthContext';

// Componente de apoyo: expone el contexto en pantalla para poder probarlo
// con botones y texto, igual que lo haría un componente real.
function ConsumidorDePrueba() {
  const { usuarioActivo, iniciarSesion, cerrarSesion } = useAuth();

  return (
    <div>
      <span data-testid="usuario">{usuarioActivo ? usuarioActivo.nombre : 'sin-sesion'}</span>
      <button onClick={() => iniciarSesion('recepcion', 'recepcion123')}>login-valido</button>
      <button onClick={() => iniciarSesion('recepcion', 'clave-incorrecta')}>login-invalido</button>
      <button onClick={cerrarSesion}>logout</button>
    </div>
  );
}

beforeEach(() => {
  sessionStorage.clear();
});

test('iniciarSesion con credenciales correctas guarda al usuario activo', () => {
  render(
    <AuthProvider>
      <ConsumidorDePrueba />
    </AuthProvider>
  );

  expect(screen.getByTestId('usuario')).toHaveTextContent('sin-sesion');

  fireEvent.click(screen.getByText('login-valido'));

  expect(screen.getByTestId('usuario')).toHaveTextContent('Camila Vidal');
  expect(sessionStorage.getItem('usuarioActivo')).not.toBeNull();
});

test('iniciarSesion con credenciales incorrectas no guarda ningún usuario', () => {
  render(
    <AuthProvider>
      <ConsumidorDePrueba />
    </AuthProvider>
  );

  fireEvent.click(screen.getByText('login-invalido'));

  expect(screen.getByTestId('usuario')).toHaveTextContent('sin-sesion');
  expect(sessionStorage.getItem('usuarioActivo')).toBeNull();
});
