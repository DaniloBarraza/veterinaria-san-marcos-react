const API_URL = 'http://localhost:8080/api/citas';

function headersAutenticados(extra = {}) {
  const guardado = sessionStorage.getItem('usuarioActivo');
  const token = guardado ? JSON.parse(guardado).token : null;
  return {
    ...extra,
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

export async function obtenerCitas() {
  const res = await fetch(API_URL, { headers: headersAutenticados() });
  if (!res.ok) throw new Error('No se pudieron obtener las citas');
  return res.json();
}

export async function crearCita(cita) {
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: headersAutenticados({ 'Content-Type': 'application/json' }),
    body: JSON.stringify(cita),
  });
  if (!res.ok) throw new Error('No se pudo crear la cita');
  return res.json();
}

export async function actualizarCita(id, cita) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: headersAutenticados({ 'Content-Type': 'application/json' }),
    body: JSON.stringify(cita),
  });
  if (!res.ok) throw new Error('No se pudo actualizar la cita');
  return res.json();
}

export async function eliminarCitaApi(id) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE',
    headers: headersAutenticados(),
  });
  if (!res.ok) throw new Error('No se pudo eliminar la cita');
}
