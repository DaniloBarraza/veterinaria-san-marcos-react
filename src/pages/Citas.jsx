import { useState } from 'react';
import Swal from 'sweetalert2';
import Sidebar from '../components/Sidebar';

function mostrarAdvertencia(mensaje) {
  Swal.fire({ icon: 'warning', title: 'Faltan datos', text: mensaje, confirmButtonColor: '#1d6fa5' });
}

function mostrarExito(mensaje) {
  Swal.fire({ icon: 'success', title: 'Listo', text: mensaje, confirmButtonColor: '#1d6fa5' });
}

const FORM_VACIO = { dueno: '', mascota: '', tipo: '', motivo: '', fecha: '', horario: '' };

function Citas() {
  const [form, setForm] = useState(FORM_VACIO);

  function actualizarCampo(campo) {
    return (e) => setForm((prev) => ({ ...prev, [campo]: e.target.value }));
  }

  function validarFormularioCitas() {
    const { dueno, mascota, tipo, motivo, fecha, horario } = form;

    if (!dueno.trim() || !mascota.trim() || !tipo || !motivo || !fecha || !horario) {
      mostrarAdvertencia('Completa todos los campos para agendar la cita.');
      return;
    }

    mostrarExito(`Cita agendada correctamente para ${mascota} el ${fecha} a las ${horario}.`);
    setForm(FORM_VACIO);
  }

  return (
    <>
    <div className="d-flex">

      <Sidebar />

      <main className="content flex-grow-1 p-5">
        <header className="d-flex justify-content-between align-items-start mb-4 flex-wrap gap-3">
          <div>
            <h1 className="text-primary fw-bold mb-1">Módulo de Citas</h1>
            <p className="text-muted mb-0">
              Agenda de horas en línea: reemplaza la agenda física, evita la pérdida de bloques
              horarios por inasistencias y permite confirmar la hora sin llamar por teléfono.
            </p>
          </div>
          <div className="d-flex gap-2">
            <button type="button" className="btn btn-outline-primary" data-bs-toggle="modal" data-bs-target="#modalHorarios">
              Horarios disponibles hoy
            </button>
            <button type="button" className="btn btn-outline-primary" data-bs-toggle="modal" data-bs-target="#modalCitasAgendadas">
              Citas agendadas hoy
            </button>
          </div>
        </header>

        <section className="card shadow-sm">
          <div className="card-body">
            <h2 className="h5 text-primary mb-3">Agendar nueva cita</h2>

            <form>
              <div className="row g-3">
                <div className="col-md-6">
                  <label htmlFor="citaDueno" className="form-label">Nombre del dueño</label>
                  <input
                    type="text"
                    className="form-control"
                    id="citaDueno"
                    name="citaDueno"
                    autoComplete="name"
                    placeholder="Ej: Juan Pérez"
                    value={form.dueno}
                    onChange={actualizarCampo('dueno')}
                  />
                </div>
                <div className="col-md-6">
                  <label htmlFor="citaMascota" className="form-label">Nombre de la mascota</label>
                  <input
                    type="text"
                    className="form-control"
                    id="citaMascota"
                    name="citaMascota"
                    autoComplete="off"
                    placeholder="Ej: Firulais"
                    value={form.mascota}
                    onChange={actualizarCampo('mascota')}
                  />
                </div>
                <div className="col-md-4">
                  <label htmlFor="citaTipo" className="form-label">Tipo de mascota</label>
                  <select className="form-select" id="citaTipo" name="citaTipo" value={form.tipo} onChange={actualizarCampo('tipo')}>
                    <option value="">Selecciona una opción</option>
                    <option>Perro</option>
                    <option>Gato</option>
                    <option>Conejo</option>
                    <option>Ave</option>
                  </select>
                </div>
                <div className="col-md-4">
                  <label htmlFor="citaMotivo" className="form-label">Motivo de consulta</label>
                  <select className="form-select" id="citaMotivo" name="citaMotivo" value={form.motivo} onChange={actualizarCampo('motivo')}>
                    <option value="">Selecciona una opción</option>
                    <option>Consulta general</option>
                    <option>Vacunación</option>
                    <option>Cirugía menor</option>
                    <option>Desparasitación</option>
                    <option>Control de peso</option>
                  </select>
                </div>
                <div className="col-md-4">
                  <label htmlFor="citaFecha" className="form-label">Fecha</label>
                  <input
                    type="date"
                    className="form-control"
                    id="citaFecha"
                    name="citaFecha"
                    value={form.fecha}
                    onChange={actualizarCampo('fecha')}
                  />
                </div>
                <div className="col-md-4">
                  <label htmlFor="citaHorario" className="form-label">Horario disponible</label>
                  <select className="form-select" id="citaHorario" name="citaHorario" value={form.horario} onChange={actualizarCampo('horario')}>
                    <option value="">Selecciona un horario</option>
                    <option>09:00 hrs</option>
                    <option>09:30 hrs</option>
                    <option>10:30 hrs</option>
                    <option>11:00 hrs</option>
                    <option>15:00 hrs</option>
                    <option>16:30 hrs</option>
                  </select>
                </div>
              </div>
              <button type="button" className="btn btn-primary mt-4" onClick={validarFormularioCitas}>
                Agendar cita
              </button>
            </form>
          </div>
        </section>
      </main>
    </div>

      <div className="modal fade" id="modalHorarios" tabIndex="-1" aria-labelledby="modalHorariosLabel" aria-hidden="true">
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h2 className="h5 modal-title text-primary" id="modalHorariosLabel">Horarios disponibles hoy</h2>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Cerrar"></button>
            </div>
            <div className="modal-body">
              <div className="d-flex flex-wrap gap-2">
                <span className="badge bg-success p-2">09:00</span>
                <span className="badge bg-success p-2">09:30</span>
                <span className="badge bg-secondary p-2">10:00</span>
                <span className="badge bg-success p-2">10:30</span>
                <span className="badge bg-success p-2">11:00</span>
                <span className="badge bg-secondary p-2">11:30</span>
                <span className="badge bg-success p-2">15:00</span>
                <span className="badge bg-secondary p-2">15:30</span>
                <span className="badge bg-success p-2">16:30</span>
              </div>
              <p className="small text-muted mt-3 mb-0">
                <span className="badge bg-success">&nbsp;</span> Disponible
                &nbsp;&nbsp;
                <span className="badge bg-secondary">&nbsp;</span> Ocupado
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="modal fade" id="modalCitasAgendadas" tabIndex="-1" aria-labelledby="modalCitasAgendadasLabel" aria-hidden="true">
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h2 className="h5 modal-title text-primary" id="modalCitasAgendadasLabel">Citas agendadas hoy</h2>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Cerrar"></button>
            </div>
            <div className="modal-body">
              <ul className="list-group list-group-flush">
                <li className="list-group-item d-flex justify-content-between align-items-center">
                  10:00 - Firulais (Consulta general)
                  <span className="badge bg-primary rounded-pill">Confirmada</span>
                </li>
                <li className="list-group-item d-flex justify-content-between align-items-center">
                  11:30 - Michi (Vacunación)
                  <span className="badge bg-primary rounded-pill">Confirmada</span>
                </li>
                <li className="list-group-item d-flex justify-content-between align-items-center">
                  15:30 - Rocky (Desparasitación)
                  <span className="badge bg-warning text-dark rounded-pill">Pendiente</span>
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

export default Citas;
