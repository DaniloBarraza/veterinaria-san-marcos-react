// Simula una llamada a un backend real (por ejemplo, un fetch/axios a una API).
// Hoy no existe conexión a una base de datos, así que esta función devuelve
// una Promise con datos ficticios después de un pequeño retraso.
// En los tests, esta función se reemplaza (mock) para no depender de un
// backend real ni de tiempos de espera.
export async function registrarVacuna(datosVacuna) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        ok: true,
        idVacuna: Date.now(),
        ...datosVacuna,
      });
    }, 300);
  });
}
