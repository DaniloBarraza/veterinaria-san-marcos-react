import { useState } from 'react';
import Swal from 'sweetalert2';
import Sidebar from '../components/Sidebar';

function mostrarAdvertencia(mensaje) {
  Swal.fire({ icon: 'warning', title: 'Faltan datos', text: mensaje, confirmButtonColor: '#1d6fa5' });
}

function mostrarExito(mensaje) {
  Swal.fire({ icon: 'success', title: 'Listo', text: mensaje, confirmButtonColor: '#1d6fa5' });
}

const FORM_VACIO = { desde: '', hasta: '', tipo: '' };

function Reportes() {
  const [form, setForm] = useState(FORM_VACIO);

  function actualizarCampo(campo) {
    return (e) => setForm((prev) => ({ ...prev, [campo]: e.target.value }));
  }

  function validarFormularioReportes() {
    const { desde, hasta, tipo } = form;

    if (!desde || !hasta || !tipo) {
      mostrarAdvertencia('Completa las fechas y el tipo de reporte.');
      return;
    }

    if (desde > hasta) {
      mostrarAdvertencia('La fecha de término debe ser posterior a la fecha de inicio.');
      return;
    }

    mostrarExito(`Reporte de "${tipo}" generado correctamente.`);
  }

  return (
    <>
    <div className="d-flex">

      <Sidebar />

      <main className="content flex-grow-1 p-5">
        <header className="mb-4">
          <h1 className="text-primary fw-bold mb-1">Módulo de Reportes</h1>
          <p className="text-muted">
            Estadísticas de atenciones por período: permite conocer pacientes nuevos,
            consultas realizadas e inasistencias sin tener que contar fichas manualmente
            en el archivador.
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
                <button type="button" className="btn btn-primary w-100" onClick={validarFormularioReportes}>
                  Generar reporte
                </button>
              </div>
            </form>
          </div>
        </section>

        <section className="row g-4 mb-4">
          <div className="col-md-3">
            <article className="card shadow-sm text-center">
              <div className="card-body">
                <h3 className="h6 text-muted">Atenciones del mes</h3>
                <p className="display-6 text-primary fw-bold mb-0">312</p>
              </div>
            </article>
          </div>
          <div className="col-md-3">
            <article className="card shadow-sm text-center">
              <div className="card-body">
                <h3 className="h6 text-muted">Pacientes nuevos</h3>
                <p className="display-6 text-primary fw-bold mb-0">28</p>
              </div>
            </article>
          </div>
          <div className="col-md-3">
            <article className="card shadow-sm text-center">
              <div className="card-body">
                <h3 className="h6 text-muted">Inasistencias</h3>
                <p className="display-6 text-primary fw-bold mb-0">20%</p>
              </div>
            </article>
          </div>
          <div className="col-md-3">
            <article className="card shadow-sm text-center">
              <div className="card-body">
                <h3 className="h6 text-muted">Vacunas aplicadas</h3>
                <p className="display-6 text-primary fw-bold mb-0">64</p>
              </div>
            </article>
          </div>
        </section>

        <section className="card shadow-sm">
          <div className="card-body">
            <h2 className="h5 text-primary mb-3">Detalle de atenciones</h2>
            <div className="table-responsive">
              <table className="table table-hover align-middle">
                <thead>
                  <tr>
                    <th>Fecha</th>
                    <th>Mascota</th>
                    <th>Motivo</th>
                    <th>Veterinario</th>
                    <th>Estado</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>05-09-2026</td>
                    <td>Firulais</td>
                    <td>Consulta general</td>
                    <td>Dr. Soto</td>
                    <td><span className="badge bg-success">Atendida</span></td>
                  </tr>
                  <tr>
                    <td>05-09-2026</td>
                    <td>Michi</td>
                    <td>Vacunación</td>
                    <td>Dra. Rivas</td>
                    <td><span className="badge bg-success">Atendida</span></td>
                  </tr>
                  <tr>
                    <td>04-09-2026</td>
                    <td>Rocky</td>
                    <td>Desparasitación</td>
                    <td>Dr. Soto</td>
                    <td><span className="badge bg-danger">Inasistencia</span></td>
                  </tr>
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
