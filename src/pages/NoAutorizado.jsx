import { Link } from 'react-router-dom';

function NoAutorizado() {
  return (
    <div className="d-flex flex-column align-items-center justify-content-center min-vh-100 text-center p-4">
      <h1 className="display-4 text-danger fw-bold">403</h1>
      <h2 className="h4 mb-3">No autorizado</h2>
      <p className="text-muted mb-4">
        Tu rol no tiene permiso para acceder a esta sección del sistema.
      </p>
      <Link to="/inicio" className="btn btn-primary">Volver al inicio</Link>
    </div>
  );
}

export default NoAutorizado;
