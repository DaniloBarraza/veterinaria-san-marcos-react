import { fetchAutenticado } from './httpCliente';

const RUTA = '/api/vacunaciones';

export async function obtenerVacunaciones() {
  const res = await fetchAutenticado(RUTA);
  return res.json();
}

export async function registrarVacuna(vacunacion) {
  const res = await fetchAutenticado(RUTA, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(vacunacion),
  });
  return res.json();
}

export async function actualizarVacunacion(id, vacunacion) {
  const res = await fetchAutenticado(`${RUTA}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(vacunacion),
  });
  return res.json();
}

export async function eliminarVacunacionApi(id) {
  await fetchAutenticado(`${RUTA}/${id}`, { method: 'DELETE' });
}
