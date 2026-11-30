import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ENLACES = [
  { to: '/inicio', modulo: 'inicio', etiqueta: '🏠 Inicio' },
  { to: '/citas', modulo: 'citas', etiqueta: '📅 Citas' },
  { to: '/ficha-clinica', modulo: 'fichas', etiqueta: '📋 Ficha Clínica' },
  { to: '/vacunacion', modulo: 'vacunacion', etiqueta: '💉 Vacunación' },
  { to: '/reportes', modulo: 'reportes', etiqueta: '📊 Reportes' },
];

function enlaceClase({ isActive }) {
  return 'nav-link text-white' + (isActive ? ' active' : '');
}

function Sidebar() {
  const { usuarioActivo, cerrarSesion } = useAuth();
  const navigate = useNavigate();

  function manejarCerrarSesion() {
    cerrarSesion();
    navigate('/');
  }

  return (
    <nav className="sidebar bg-primary text-white d-flex flex-column p-3">
      <span className="navbar-brand text-white mb-2">🐾 Veterinaria San Marcos</span>
      <div className="small text-white-50 mb-4">
        <div>{usuarioActivo?.nombre}</div>
        <div>{usuarioActivo?.rol}</div>
      </div>

      <ul className="nav nav-pills flex-column mb-auto gap-1">
        {ENLACES.filter((enlace) => usuarioActivo?.modulos.includes(enlace.modulo)).map((enlace) => (
          <li className="nav-item" key={enlace.to}>
            <NavLink to={enlace.to} className={enlaceClase}>{enlace.etiqueta}</NavLink>
          </li>
        ))}
      </ul>

      <button type="button" className="btn btn-outline-light btn-sm mt-4" onClick={manejarCerrarSesion}>
        Cerrar sesión
      </button>
    </nav>
  );
}

export default Sidebar;
