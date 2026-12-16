export function decodificarToken(token) {
  if (!token) return null;
  try {
    const payload = token.split('.')[1];
    const json = decodeURIComponent(
      atob(payload.replace(/-/g, '+').replace(/_/g, '/'))
        .split('')
        .map((c) => '%' + c.charCodeAt(0).toString(16).padStart(2, '0'))
        .join('')
    );
    return JSON.parse(json);
  } catch {
    return null;
  }
}

export function estaExpirado(token) {
  const payload = decodificarToken(token);
  if (!payload?.exp) return true;
  return Date.now() >= payload.exp * 1000;
}
