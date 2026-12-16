import { useEffect, useState } from 'react';
import Swal from 'sweetalert2';
import Sidebar from '../components/Sidebar';
import { obtenerReportes, generarReporte, eliminarReporteApi } from '../services/reportesService';

function mostrarAdvertencia(mensaje) {
  Swal.fire({ icon: 'warning', title: 'Faltan datos', text: mensaje, confirmButtonColor: '#1d6fa5' });
}

function mostrarExito(mensaje) {
  Swal.fire({ icon: 'success', title: 'Listo', text: mensaje, confirmButtonColor: '#1d6fa5' });
}

const FORM_VACIO = { desde: '', hasta: '', tipo: '' };

function Reportes() {
  const [reportes, setReportes] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [form, setForm] = useState(FORM_VACIO);
  const [ultimoReporte, setUltimoReporte] = useState(null);

  function cargarReportes() {
    setCargando(true);
    obtenerReportes()
      .then((datos) => {
        setReportes(datos);
        if (datos.length > 0) setUltimoReporte(datos[datos.length - 1]);
      })
      .catch((error) => Swal.fire({ icon: 'error', title: 'Error', text: error.message || 'No se pudieron cargar los reportes.', confirmButtonColor: '#1d6fa5' }))
      .finally(() => setCargando(false));
  }

  useEffect(() => {
    cargarReportes();
  }, []);

  function actualizarCampo(campo) {
    return (e) => setForm((prev) => ({ ...prev, [campo]: e.target.value }));
  }

  async function generar() {
    const { desde, hasta, tipo } = form;

    if (!desde || !hasta || !tipo) {
      mostrarAdvertencia('Completa las fechas y el tipo de reporte.');
      return;
    }

    if (desde > hasta) {
      mostrarAdvertencia('La fecha de término debe ser posterior a la fecha de inicio.');
      return;
    }

    try {
      const reporte = await generarReporte({ tipo, desde, hasta });
      setUltimoReporte(reporte);
      mostrarExito(`Reporte de "${tipo}" generado correctamente.`);
      setForm(FORM_VACIO);
      cargarReportes();
    } catch (error) {
      Swal.fire({ icon: 'error', title: 'Error', text: error.message || 'No se pudo generar el reporte.', confirmButtonColor: '#1d6fa5' });
    }
  }

  function eliminarReporte(reporte) {
    Swal.fire({
      icon: 'warning',
      title: '¿Eliminar reporte?',
      text: `Se eliminará el reporte "${reporte.tipo}" del historial.`,
      showCancelButton: true,
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar',
      confirmButtonColor: '#c0392b',
      cancelButtonColor: '#1d6fa5',
    }).then((resultado) => {
      if (resultado.isConfirmed) {
        eliminarReporteApi(reporte.id)
          .then(() => {
            mostrarExito('Reporte eliminado correctamente.');
            if (ultimoReporte?.id === reporte.id) setUltimoReporte(null);
            cargarReportes();
          })
          .catch((error) => Swal.fire({ icon: 'error', title: 'Error', text: error.message || 'No se pudo eliminar el reporte.', confirmButtonColor: '#1d6fa5' }));
      }
    });
  }

  return (
    <>
    <div className="d-flex">

      <Sidebar />

      <main className="content flex-grow-1 p-5">
        <header className="mb-4">
          <h1 className="text-primary fw-bold mb-1">Módulo de Reportes</h1>
          <p className="text-muted">
            Estadísticas de atención por período, calculadas automáticamente por el
            servidor a partir de los datos reales de Citas y Vacunación.
          </p>
        </header>

        <section className="card shadow-sm mb-4">
          <div className="card-body">
            <h2 className="h5 text-primary mb-3">Generar reporte</h2>

            <form className="row g-3 align-items-end">
              <div className="col-md-3">
                <label htmlFor="reporteDesde" className="form-label">Desde</label>
                <input
                  type="date"
                  className="form-control"
                  id="reporteDesde"
                  name="reporteDesde"
                  value={form.desde}
                  onChange={actualizarCampo('desde')}
                />
              </div>
              <div className="col-md-3">
                <label htmlFor="reporteHasta" className="form-label">Hasta</label>
                <input
                  type="date"
                  className="form-control"
                  id="reporteHasta"
                  name="reporteHasta"
                  value={form.hasta}
                  onChange={actualizarCampo('hasta')}
                />
              </div>
              <div className="col-md-3">
                <label htmlFor="reporteTipo" className="form-label">Tipo de reporte</label>
                <select className="form-select" id="reporteTipo" name="reporteTipo" value={form.tipo} onChange={actualizarCampo('tipo')}>
                  <option value="">Selecciona una opción</option>
                  <option>Atenciones por período</option>
                  <option>Pacientes nuevos</option>
                  <option>Inasistencias</option>
                  <option>Vacunación</option>
                </select>
              </div>
              <div className="col-md-3">
                <button type="button" className="btn btn-primary w-100" onClick={generar}>
                  Generar reporte
                </button>
              </div>
            </form>
          </div>
        </section>

        {ultimoReporte && (
          <section className="row g-4 mb-4">
            <div className="col-md-3">
              <article className="card shadow-sm text-center">
                <div className="card-body">
                  <h3 className="h6 text-muted">Atenciones</h3>
                  <p className="display-6 text-primary fw-bold mb-0">{ultimoReporte.totalAtenciones}</p>
                </div>
              </article>
            </div>
            <div className="col-md-3">
              <article className="card shadow-sm text-center">
                <div className="card-body">
                  <h3 className="h6 text-muted">Pacientes nuevos</h3>
                  <p className="display-6 text-primary fw-bold mb-0">{ultimoReporte.pacientesNuevos}</p>
                </div>
              </article>
            </div>
            <div className="col-md-3">
              <article className="card shadow-sm text-center">
                <div className="card-body">
                  <h3 className="h6 text-muted">Inasistencias</h3>
                  <p className="display-6 text-primary fw-bold mb-0">{ultimoReporte.inasistencias}</p>
                </div>
              </article>
            </div>
            <div className="col-md-3">
              <article className="card shadow-sm text-center">
                <div className="card-body">
                  <h3 className="h6 text-muted">Vacunas aplicadas</h3>
                  <p className="display-6 text-primary fw-bold mb-0">{ultimoReporte.vacunasAplicadas}</p>
                </div>
              </article>
            </div>
          </section>
        )}

        <section className="card shadow-sm">
          <div className="card-body">
            <h2 className="h5 text-primary mb-3">Historial de reportes generados</h2>
            <div className="table-responsive">
              <table className="table table-hover align-middle">
                <thead>
                  <tr>
                    <th>Tipo</th>
                    <th>Desde</th>
                    <th>Hasta</th>
                    <th>Atenciones</th>
                    <th>Pacientes nuevos</th>
                    <th>Inasistencias</th>
                    <th>Vacunas</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {reportes.map((r) => (
                    <tr key={r.id}>
                      <td>{r.tipo}</td>
                      <td>{r.desde}</td>
                      <td>{r.hasta}</td>
                      <td>{r.totalAtenciones}</td>
                      <td>{r.pacientesNuevos}</td>
                      <td>{r.inasistencias}</td>
                      <td>{r.vacunasAplicadas}</td>
                      <td>
                        <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => eliminarReporte(r)}>
                          Eliminar
                        </button>
                      </td>
                    </tr>
                  ))}
                  {!cargando && reportes.length === 0 && (
                    <tr>
                      <td colSpan="8" className="text-center text-muted py-4">
                        Todavía no se ha generado ningún reporte.
                      </td>
                    </tr>
                  )}
                  {cargando && (
                    <tr>
                      <td colSpan="8" className="text-center text-muted py-4">
                        Cargando historial de reportes...
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </main>
    </div>

      <footer className="text-center bg-primary text-white py-3 small">
        &copy; 2026 Veterinaria San Marcos
      </footer>
    </>
  );
}

export default Reportes;
