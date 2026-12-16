import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Swal from 'sweetalert2';
import { useAuth } from '../context/AuthContext';

function mostrarAdvertencia(mensaje) {
  Swal.fire({ icon: 'warning', title: 'Faltan datos', text: mensaje, confirmButtonColor: '#1d6fa5' });
}

function mostrarError(mensaje) {
  Swal.fire({ icon: 'error', title: 'Error', text: mensaje, confirmButtonColor: '#1d6fa5' });
}

function Login() {
  const [usuario, setUsuario] = useState('');
  const [password, setPassword] = useState('');
  const { iniciarSesion } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (location.state?.sesionExpirada) {
      mostrarAdvertencia('Tu sesión expiró, inicia sesión de nuevo.');
    }
  }, [location.state]);

  function manejarIniciarSesion() {
    if (!usuario.trim() || !password.trim()) {
      mostrarAdvertencia('Ingresa tu usuario y contraseña.');
      return;
    }

    iniciarSesion(usuario.trim(), password.trim())
      .then(() => navigate('/inicio'))
      .catch((error) => mostrarError(error.message || 'No se pudo conectar con el servidor.'));
  }

  return (
    <div className="d-flex flex-column min-vh-100 bg-primary bg-gradient">

      <header className="text-center text-white py-3">
        <span className="fs-5 fw-semibold">🐾 Veterinaria San Marcos</span>
      </header>

      <main className="d-flex align-items-center justify-content-center flex-grow-1">
        <div className="card shadow login-card">
          <div className="card-body p-4">
            <div className="text-center mb-4">
              <h1 className="h3 text-primary fw-bold">Ingreso al sistema</h1>
              <p className="text-muted">Ingresa con tu cuenta según tu perfil</p>
            </div>

            <form>
              <div className="mb-3">
                <label htmlFor="usuario" className="form-label">Usuario</label>
                <input
                  type="text"
                  className="form-control"
                  id="usuario"
                  name="usuario"
                  autoComplete="username"
                  placeholder="Ej: recepcion"
                  value={usuario}
                  onChange={(e) => setUsuario(e.target.value)}
                />
              </div>
              <div className="mb-3">
                <label htmlFor="password" className="form-label">Contraseña</label>
                <input
                  type="password"
                  className="form-control"
                  id="password"
                  name="password"
                  autoComplete="current-password"
                  placeholder="Ingresa tu contraseña"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              <button type="button" className="btn btn-primary w-100" onClick={manejarIniciarSesion}>
                Iniciar sesión
              </button>
            </form>

            <hr className="my-4" />

            <p className="small text-muted mb-1">Usuarios de prueba:</p>
            <ul className="small text-muted mb-0">
              <li>recepcion / recepcion123</li>
              <li>veterinario / veterinario123</li>
              <li>admin / admin123</li>
            </ul>
          </div>
        </div>
      </main>

      <footer className="text-center text-white py-3 small">
        &copy; 2026 Veterinaria San Marcos
      </footer>

    </div>
  );
}

export default Login;
