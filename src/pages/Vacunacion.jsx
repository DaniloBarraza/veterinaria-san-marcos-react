import { useState } from 'react';
import Swal from 'sweetalert2';
import Sidebar from '../components/Sidebar';
import { registrarVacuna } from '../services/vacunasService';

function mostrarAdvertencia(mensaje) {
  Swal.fire({ icon: 'warning', title: 'Faltan datos', text: mensaje, confirmButtonColor: '#1d6fa5' });
}

function mostrarExito(mensaje) {
  Swal.fire({ icon: 'success', title: 'Listo', text: mensaje, confirmButtonColor: '#1d6fa5' });
}

function mostrarError(mensaje) {
  Swal.fire({ icon: 'error', title: 'Error', text: mensaje, confirmButtonColor: '#1d6fa5' });
}

const FORM_VACIO = { mascota: '', tipo: '', fechaAplicacion: '', proximaDosis: '' };

function Vacunacion() {
  const [form, setForm] = useState(FORM_VACIO);

  function actualizarCampo(campo) {
    return (e) => setForm((prev) => ({ ...prev, [campo]: e.target.value }));
  }

  async function validarFormularioVacunacion() {
    const { mascota, tipo, fechaAplicacion, proximaDosis } = form;

    if (!mascota.trim() || !tipo || !fechaAplicacion || !proximaDosis) {
      mostrarAdvertencia('Completa todos los campos para registrar la vacuna.');
      return;
    }

    try {
      const resultado = await registrarVacuna({ mascota, tipo, fechaAplicacion, proximaDosis });

      if (!resultado.ok) {
        mostrarError('No se pudo registrar la vacuna. Intenta nuevamente.');
        return;
      }

      mostrarExito(`Vacuna registrada correctamente para ${mascota}.`);
      setForm(FORM_VACIO);
    } catch {
      mostrarError('No se pudo registrar la vacuna. Intenta nuevamente.');
    }
  }

  return (
    <>
    <div className="d-flex">

      <Sidebar />

      <main className="content flex-grow-1 p-5">
        <header className="mb-4">
          <h1 className="text-primary fw-bold mb-1">Módulo de Vacunación</h1>
          <p className="text-muted">
            Historial de vacunación digital: los dueños ya no dependen de recordar
            cuándo vence la próxima vacuna, ya que el sistema registra cada dosis
            y permite avisar antes del vencimiento.
          </p>
        </header>

        <div className="row g-4">

          <section className="col-lg-5">
            <article className="card shadow-sm h-100">
              <div className="card-body">
                <h2 className="h5 text-primary mb-3">Registrar nueva vacuna</h2>

                <form>
                  <div className="mb-3">
                    <label htmlFor="vacunaMascota" className="form-label">Mascota</label>
                    <input
                      type="text"
                      className="form-control"
                      id="vacunaMascota"
                      name="vacunaMascota"
                      autoComplete="off"
                      placeholder="Ej: Firulais"
                      value={form.mascota}
                      onChange={actualizarCampo('mascota')}
                    />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="vacunaTipo" className="form-label">Tipo de vacuna</label>
                    <select className="form-select" id="vacunaTipo" name="vacunaTipo" value={form.tipo} onChange={actualizarCampo('tipo')}>
                      <option value="">Selecciona una opción</option>
                      <option>Antirrábica</option>
                      <option>Óctuple / Séxtuple</option>
                      <option>Triple felina</option>
                      <option>Antiparasitaria</option>
                    </select>
                  </div>
                  <div className="mb-3">
                    <label htmlFor="vacunaFechaAplicacion" className="form-label">Fecha de aplicación</label>
                    <input
                      type="date"
                      className="form-control"
                      id="vacunaFechaAplicacion"
                      name="vacunaFechaAplicacion"
                      value={form.fechaAplicacion}
                      onChange={actualizarCampo('fechaAplicacion')}
                    />
                  </div>
                  <div className="mb-4">
                    <label htmlFor="vacunaProximaDosis" className="form-label">Próxima dosis (vencimiento)</label>
                    <input
                      type="date"
                      className="form-control"
                      id="vacunaProximaDosis"
                      name="vacunaProximaDosis"
                      value={form.proximaDosis}
                      onChange={actualizarCampo('proximaDosis')}
                    />
                  </div>
                  <button type="button" className="btn btn-primary w-100" onClick={validarFormularioVacunacion}>
                    Guardar vacuna
                  </button>
                </form>
              </div>
            </article>
          </section>

          <section className="col-lg-7">
            <article className="card shadow-sm h-100">
              <div className="card-body">
                <h2 className="h5 text-primary mb-3">Próximos vencimientos</h2>
                <div className="table-responsive">
                  <table className="table table-hover align-middle">
                    <thead>
                      <tr>
                        <th>Mascota</th>
                        <th>Dueño</th>
                        <th>Vacuna</th>
                        <th>Vence</th>
                        <th>Estado</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Firulais</td>
                        <td>Juan Pérez</td>
                        <td>Antirrábica</td>
                        <td>15-09-2026</td>
                        <td><span className="badge bg-warning text-dark">Próxima a vencer</span></td>
                      </tr>
                      <tr>
                        <td>Michi</td>
                        <td>Ana Soto</td>
                        <td>Triple felina</td>
                        <td>02-08-2026</td>
                        <td><span className="badge bg-danger">Vencida</span></td>
                      </tr>
                      <tr>
                        <td>Rocky</td>
                        <td>Pedro Muñoz</td>
                        <td>Óctuple</td>
                        <td>20-12-2026</td>
                        <td><span className="badge bg-success">Al día</span></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </article>
          </section>

        </div>
      </main>
    </div>

      <footer className="text-center bg-primary text-white py-3 small">
        &copy; 2026 Veterinaria San Marcos
      </footer>
    </>
  );
}

export default Vacunacion;
