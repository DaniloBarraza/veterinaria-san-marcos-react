import { useState } from 'react';
import Swal from 'sweetalert2';
import Sidebar from '../components/Sidebar';

function mostrarAdvertencia(mensaje) {
  Swal.fire({ icon: 'warning', title: 'Faltan datos', text: mensaje, confirmButtonColor: '#1d6fa5' });
}

function mostrarExito(mensaje) {
  Swal.fire({ icon: 'success', title: 'Listo', text: mensaje, confirmButtonColor: '#1d6fa5' });
}

const FORM_VACIO = { diagnostico: '', medicamentos: '', proximoControl: '' };

function FichaClinica() {
  const [form, setForm] = useState(FORM_VACIO);

  function actualizarCampo(campo) {
    return (e) => setForm((prev) => ({ ...prev, [campo]: e.target.value }));
  }

  function validarFormularioFicha() {
    const { diagnostico, medicamentos, proximoControl } = form;

    if (!diagnostico.trim() || !medicamentos.trim() || !proximoControl) {
      mostrarAdvertencia('Completa el diagnóstico, los medicamentos y el próximo control.');
      return;
    }

    mostrarExito('Ficha clínica actualizada correctamente.');
    setForm(FORM_VACIO);
  }

  return (
    <>
    <div className="d-flex">

      <Sidebar />

      <main className="content flex-grow-1 p-5">
        <header className="mb-4">
          <h1 className="text-primary fw-bold mb-1">Módulo de Ficha Clínica</h1>
          <p className="text-muted">
            Historial digital del paciente: reemplaza el archivador físico, evita fichas
            dañadas o extraviadas y permite que más de un veterinario consulte la ficha
            al mismo tiempo desde cualquier dispositivo.
          </p>
        </header>

        <div className="row g-4">

          <section className="col-lg-4">
            <article className="card shadow-sm h-100">
              <div className="card-body">
                <h2 className="h5 text-primary mb-3">Buscar paciente</h2>
                <div className="mb-3">
                  <label htmlFor="buscarFicha" className="form-label">Nombre de la mascota o dueño</label>
                  <input type="text" className="form-control" id="buscarFicha" name="buscarFicha" autoComplete="off" placeholder="Ej: Firulais o Juan Pérez" />
                </div>
                <button type="button" className="btn btn-primary w-100 mb-4">Buscar ficha</button>

                <h3 className="h6 text-muted">Resultados recientes</h3>
                <ul className="list-group list-group-flush">
                  <li className="list-group-item">
                    <a href="#!" className="text-decoration-none">Firulais - Juan Pérez</a>
                  </li>
                  <li className="list-group-item">
                    <a href="#!" className="text-decoration-none">Michi - Ana Soto</a>
                  </li>
                  <li className="list-group-item">
                    <a href="#!" className="text-decoration-none">Rocky - Pedro Muñoz</a>
                  </li>
                </ul>
              </div>
            </article>
          </section>

          <section className="col-lg-8">
            <article className="card shadow-sm h-100">
              <div className="card-body">
                <div className="d-flex align-items-center justify-content-between gap-3 mb-4 flex-wrap">
                  <div className="d-flex align-items-center gap-3">
                    <img src="https://placehold.co/90x90/1d6fa5/ffffff?text=🐶" className="rounded" alt="Foto de la mascota Firulais" />
                    <div>
                      <h2 className="h5 text-primary mb-0">Ficha clínica</h2>
                      <p className="text-muted small mb-0">Firulais - Juan Pérez</p>
                    </div>
                  </div>
                  <button type="button" className="btn btn-outline-primary" data-bs-toggle="modal" data-bs-target="#modalHistorial">
                    Historial de consultas
                  </button>
                </div>

                <div className="row g-3 mb-4">
                  <div className="col-md-6">
                    <label className="form-label">Nombre de la mascota</label>
                    <input type="text" className="form-control" defaultValue="Firulais" readOnly />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Dueño</label>
                    <input type="text" className="form-control" defaultValue="Juan Pérez" readOnly />
                  </div>
                  <div className="col-md-4">
                    <label className="form-label">Especie</label>
                    <input type="text" className="form-control" defaultValue="Perro" readOnly />
                  </div>
                  <div className="col-md-4">
                    <label className="form-label">Raza</label>
                    <input type="text" className="form-control" defaultValue="Mestizo" readOnly />
                  </div>
                  <div className="col-md-4">
                    <label className="form-label">Edad</label>
                    <input type="text" className="form-control" defaultValue="3 años" readOnly />
                  </div>
                </div>

                <h3 className="h6 text-primary">Nueva entrada de consulta</h3>

                <form>
                  <div className="mb-3">
                    <label htmlFor="fichaDiagnostico" className="form-label">Diagnóstico</label>
                    <textarea
                      className="form-control"
                      id="fichaDiagnostico"
                      name="fichaDiagnostico"
                      rows="2"
                      placeholder="Describe el diagnóstico"
                      value={form.diagnostico}
                      onChange={actualizarCampo('diagnostico')}
                    ></textarea>
                  </div>
                  <div className="mb-3">
                    <label htmlFor="fichaMedicamentos" className="form-label">Medicamentos recetados</label>
                    <textarea
                      className="form-control"
                      id="fichaMedicamentos"
                      name="fichaMedicamentos"
                      rows="2"
                      placeholder="Describe los medicamentos y dosis"
                      value={form.medicamentos}
                      onChange={actualizarCampo('medicamentos')}
                    ></textarea>
                  </div>
                  <div className="mb-3">
                    <label htmlFor="fichaProximoControl" className="form-label">Próximo control</label>
                    <input
                      type="date"
                      className="form-control"
                      id="fichaProximoControl"
                      name="fichaProximoControl"
                      value={form.proximoControl}
                      onChange={actualizarCampo('proximoControl')}
                    />
                  </div>
                  <button type="button" className="btn btn-primary w-100" onClick={validarFormularioFicha}>
                    Guardar en la ficha
                  </button>
                </form>
              </div>
            </article>
          </section>

        </div>
      </main>
    </div>

      <div className="modal fade" id="modalHistorial" tabIndex="-1" aria-labelledby="modalHistorialLabel" aria-hidden="true">
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h2 className="h5 modal-title text-primary" id="modalHistorialLabel">Historial de consultas</h2>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Cerrar"></button>
            </div>
            <div className="modal-body">
              <ul className="list-group list-group-flush">
                <li className="list-group-item">
                  <strong>12-05-2026:</strong> Consulta general - Antiparasitario oral recetado.
                </li>
                <li className="list-group-item">
                  <strong>03-02-2026:</strong> Control de peso - Sin novedad.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <footer className="text-center bg-primary text-white py-3 small">
        &copy; 2026 Veterinaria San Marcos
      </footer>
    </>
  );
}

export default FichaClinica;
