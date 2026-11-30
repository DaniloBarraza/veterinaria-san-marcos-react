import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Swal from 'sweetalert2';
import { AuthProvider } from '../../context/AuthContext';
import Citas from '../Citas';

// Se simula sweetalert2 completo: en los tests no queremos que se abra
// una alerta real en el DOM, solo verificar CON QUÉ datos se la llamó.
vi.mock('sweetalert2', () => ({
  default: { fire: vi.fn() },
}));

beforeEach(() => {
  sessionStorage.setItem(
    'usuarioActivo',
    JSON.stringify({
      usuario: 'recepcion',
      nombre: 'Camila Vidal',
      rol: 'Recepcionista',
      modulos: ['inicio', 'citas', 'fichas'],
    })
  );
  Swal.fire.mockClear();
});

afterEach(() => {
  sessionStorage.clear();
});

test('muestra advertencia si se intenta crear una cita con el formulario vacío', () => {
  render(
    <MemoryRouter>
      <AuthProvider>
        <Citas />
      </AuthProvider>
    </MemoryRouter>
  );

  fireEvent.click(screen.getByRole('button', { name: /nueva cita/i }));
  fireEvent.click(screen.getByRole('button', { name: /crear cita/i }));

  expect(Swal.fire).toHaveBeenCalledWith(
    expect.objectContaining({ icon: 'warning' })
  );
});
