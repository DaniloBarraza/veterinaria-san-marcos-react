import { fetchAutenticado } from './httpCliente';

const RUTA = '/api/fichas-clinicas';

export async function obtenerFichasClinicas() {
  const res = await fetchAutenticado(RUTA);
  return res.json();
}

export async function crearFichaClinica(ficha) {
  const res = await fetchAutenticado(RUTA, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(ficha),
  });
  return res.json();
}

export async function actualizarFichaClinica(id, ficha) {
  const res = await fetchAutenticado(`${RUTA}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(ficha),
  });
  return res.json();
}

export async function eliminarFichaClinicaApi(id) {
  await fetchAutenticado(`${RUTA}/${id}`, { method: 'DELETE' });
}
