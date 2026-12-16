import { render, screen } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from '../../context/AuthContext';
import RutaProtegida from '../RutaProtegida';

beforeEach(() => {
  sessionStorage.clear();
});

test('redirige al login si no hay usuario con sesión iniciada', () => {
  render(
    <MemoryRouter initialEntries={['/citas']}>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<div>Pantalla de login</div>} />
          <Route
            path="/citas"
            element={
              <RutaProtegida modulo="citas">
                <div>Pantalla de citas</div>
              </RutaProtegida>
            }
          />
        </Routes>
      </AuthProvider>
    </MemoryRouter>
  );

  expect(screen.getByText('Pantalla de login')).toBeInTheDocument();
  expect(screen.queryByText('Pantalla de citas')).not.toBeInTheDocument();
});

test('redirige a No autorizado si el usuario no tiene permiso sobre ese módulo', () => {
  sessionStorage.setItem(
    'usuarioActivo',
    JSON.stringify({
      usuario: 'recepcion',
      nombre: 'Camila Vidal',
      rol: 'Recepcionista',
      modulos: ['inicio', 'citas', 'fichas'],
    })
  );

  render(
    <MemoryRouter initialEntries={['/reportes']}>
      <AuthProvider>
        <Routes>
          <Route path="/no-autorizado" element={<div>Pantalla de no autorizado</div>} />
          <Route
            path="/reportes"
            element={
              <RutaProtegida modulo="reportes">
                <div>Pantalla de reportes</div>
              </RutaProtegida>
            }
          />
        </Routes>
      </AuthProvider>
    </MemoryRouter>
  );

  expect(screen.getByText('Pantalla de no autorizado')).toBeInTheDocument();
  expect(screen.queryByText('Pantalla de reportes')).not.toBeInTheDocument();
});
