let manejador = null;

export function registrarManejadorSesionExpirada(fn) {
  manejador = fn;
}

export function notificarSesionExpirada() {
  if (manejador) manejador();
}
