import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Swal from 'sweetalert2';
import { AuthProvider } from '../../context/AuthContext';
import Vacunacion from '../Vacunacion';
import { obtenerVacunaciones, registrarVacuna } from '../../services/vacunasService';

// Se simula (mock) el servicio que hablaría con el backend real, para no
// depender de una conexión real en los tests.
vi.mock('../../services/vacunasService', () => ({
  obtenerVacunaciones: vi.fn(),
  registrarVacuna: vi.fn(),
  actualizarVacunacion: vi.fn(),
  eliminarVacunacionApi: vi.fn(),
}));

vi.mock('sweetalert2', () => ({
  default: { fire: vi.fn() },
}));

function llenarFormulario() {
  fireEvent.change(screen.getByLabelText('Mascota'), { target: { value: 'Firulais' } });
  fireEvent.change(screen.getByLabelText('Tipo de vacuna'), { target: { value: 'Antirrábica' } });
  fireEvent.change(screen.getByLabelText('Fecha de aplicación'), { target: { value: '2026-01-10' } });
  fireEvent.change(screen.getByLabelText('Próxima dosis (vencimiento)'), { target: { value: '2026-07-10' } });
}

beforeEach(() => {
  sessionStorage.setItem(
    'usuarioActivo',
    JSON.stringify({
      usuario: 'veterinario',
      nombre: 'Dr. Andrés Soto',
      rol: 'Médico Veterinario',
      modulos: ['inicio', 'fichas', 'vacunacion'],
    })
  );
  obtenerVacunaciones.mockReset().mockResolvedValue([]);
  registrarVacuna.mockReset();
  Swal.fire.mockClear();
});

afterEach(() => {
  sessionStorage.clear();
});

test('no llama al servicio si el formulario está incompleto', async () => {
  render(
    <MemoryRouter>
      <AuthProvider>
        <Vacunacion />
      </AuthProvider>
    </MemoryRouter>
  );

  fireEvent.click(await screen.findByRole('button', { name: /nueva vacuna/i }));
  fireEvent.click(screen.getByRole('button', { name: /guardar vacuna/i }));

  expect(registrarVacuna).not.toHaveBeenCalled();
  expect(Swal.fire).toHaveBeenCalledWith(expect.objectContaining({ icon: 'warning' }));
});

test('llama al servicio (mock) con los datos del formulario y muestra éxito', async () => {
  registrarVacuna.mockResolvedValueOnce({ id: 1, mascota: 'Firulais' });

  render(
    <MemoryRouter>
      <AuthProvider>
        <Vacunacion />
      </AuthProvider>
    </MemoryRouter>
  );

  fireEvent.click(await screen.findByRole('button', { name: /nueva vacuna/i }));
  llenarFormulario();
  fireEvent.click(screen.getByRole('button', { name: /guardar vacuna/i }));

  await waitFor(() => {
    expect(registrarVacuna).toHaveBeenCalledWith(expect.objectContaining({
      mascota: 'Firulais',
      tipo: 'Antirrábica',
      fechaAplicacion: '2026-01-10',
      proximaDosis: '2026-07-10',
    }));
  });

  expect(Swal.fire).toHaveBeenCalledWith(expect.objectContaining({ icon: 'success' }));
});

test('si el servicio (mock) falla, se muestra un mensaje de error', async () => {
  registrarVacuna.mockRejectedValueOnce(new Error('Falla simulada de red'));

  render(
    <MemoryRouter>
      <AuthProvider>
        <Vacunacion />
      </AuthProvider>
    </MemoryRouter>
  );

  fireEvent.click(await screen.findByRole('button', { name: /nueva vacuna/i }));
  llenarFormulario();
  fireEvent.click(screen.getByRole('button', { name: /guardar vacuna/i }));

  await waitFor(() => {
    expect(Swal.fire).toHaveBeenCalledWith(expect.objectContaining({ icon: 'error' }));
  });
});
