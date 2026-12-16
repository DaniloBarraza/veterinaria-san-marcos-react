import { fetchAutenticado } from './httpCliente';

const RUTA = '/api/citas';

export async function obtenerCitas() {
  const res = await fetchAutenticado(RUTA);
  return res.json();
}

export async function crearCita(cita) {
  const res = await fetchAutenticado(RUTA, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(cita),
  });
  return res.json();
}

export async function actualizarCita(id, cita) {
  const res = await fetchAutenticado(`${RUTA}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(cita),
  });
  return res.json();
}

export async function cambiarEstadoCita(id, estado) {
  const res = await fetchAutenticado(`${RUTA}/${id}/estado`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ estado }),
  });
  return res.json();
}

export async function eliminarCitaApi(id) {
  await fetchAutenticado(`${RUTA}/${id}`, { method: 'DELETE' });
}
