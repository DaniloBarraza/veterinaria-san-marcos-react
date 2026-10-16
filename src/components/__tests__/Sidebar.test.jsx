import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AuthProvider } from '../../context/AuthContext';
import Sidebar from '../Sidebar';

beforeEach(() => {
  sessionStorage.clear();
});

test('oculta Reportes para un rol que no tiene ese módulo', () => {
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
    <MemoryRouter>
      <AuthProvider>
        <Sidebar />
      </AuthProvider>
    </MemoryRouter>
  );

  expect(screen.getByText(/Citas/)).toBeInTheDocument();
  expect(screen.queryByText(/Reportes/)).not.toBeInTheDocument();
});

test('muestra los 5 módulos para un rol de administración', () => {
  sessionStorage.setItem(
    'usuarioActivo',
    JSON.stringify({
      usuario: 'admin',
      nombre: 'Marcela Rivas',
      rol: 'Administradora',
      modulos: ['inicio', 'citas', 'fichas', 'vacunacion', 'reportes'],
    })
  );

  render(
    <MemoryRouter>
      <AuthProvider>
        <Sidebar />
      </AuthProvider>
    </MemoryRouter>
  );

  expect(screen.getByText(/Reportes/)).toBeInTheDocument();
  expect(screen.getByText(/Vacunación/)).toBeInTheDocument();
});
