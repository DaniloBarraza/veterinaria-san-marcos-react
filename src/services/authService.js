const API_URL = 'http://localhost:8080/api/auth';

export async function login(usuario, clave) {
  const res = await fetch(`${API_URL}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ usuario, clave }),
  });

  if (!res.ok) return null;
  return res.json();
}
