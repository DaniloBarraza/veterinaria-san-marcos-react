import { fetchAutenticado } from './httpCliente';

const RUTA = '/api/reportes';

export async function obtenerReportes() {
  const res = await fetchAutenticado(RUTA);
  return res.json();
}

export async function generarReporte(reporte) {
  const res = await fetchAutenticado(RUTA, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(reporte),
  });
  return res.json();
}

export async function eliminarReporteApi(id) {
  await fetchAutenticado(`${RUTA}/${id}`, { method: 'DELETE' });
}
