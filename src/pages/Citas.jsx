import { useEffect, useState } from 'react';
import Swal from 'sweetalert2';
import Sidebar from '../components/Sidebar';
import { obtenerCitas, crearCita, actualizarCita, cambiarEstadoCita, eliminarCitaApi } from '../services/citasService';

function mostrarAdvertencia(mensaje) {
  Swal.fire({ icon: 'warning', title: 'Faltan datos', text: mensaje, confirmButtonColor: '#1d6fa5' });
}

function mostrarExito(mensaje) {
  Swal.fire({ icon: 'success', title: 'Listo', text: mensaje, confirmButtonColor: '#1d6fa5' });
}

const FORM_VACIO = { dueno: '', mascota: '', tipo: '', motivo: '', fecha: '', horario: '', estado: 'PENDIENTE' };

function badgeEstado(estado) {
  switch (estado) {
    case 'ATENDIDA':
      return 'bg-success';
    case 'CONFIRMADA':
      return 'bg-primary';
    case 'CANCELADA':
      return 'bg-danger';
    default:
      return 'bg-secondary';
  }
}

function Citas() {
  const [citas, setCitas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [busqueda, setBusqueda] = useState('');
  const [form, setForm] = useState(FORM_VACIO);
  const [editandoId, setEditandoId] = useState(null);
  const [mostrarModal, setMostrarModal] = useState(false);

  function cargarCitas() {
    setCargando(true);
    obtenerCitas()
      .then((datos) => setCitas(datos))
      .catch((error) => Swal.fire({ icon: 'error', title: 'Error', text: error.message || 'No se pudo conectar con el servidor de citas.', confirmButtonColor: '#1d6fa5' }))
      .finally(() => setCargando(false));
  }

  useEffect(() => {
    cargarCitas();
  }, []);

  function actualizarCampo(campo) {
    return (e) => setForm((prev) => ({ ...prev, [campo]: e.target.value }));
  }

  function abrirModalNueva() {
    setForm(FORM_VACIO);
    setEditandoId(null);
    setMostrarModal(true);
  }

  function abrirModalEditar(cita) {
    setForm({
      dueno: cita.dueno,
      mascota: cita.mascota,
      tipo: cita.tipo,
      motivo: cita.motivo,
      fecha: cita.fecha,
      horario: cita.horario,
      estado: cita.estado,
    });
    setEditandoId(cita.id);
    setMostrarModal(true);
  }

  function cerrarModal() {
    setMostrarModal(false);
  }

  async function guardarCita() {
    const { dueno, mascota, tipo, motivo, fecha, horario, estado } = form;

    if (!dueno.trim() || !mascota.trim() || !tipo || !motivo || !fecha || !horario) {
      mostrarAdvertencia('Completa todos los campos para agendar la cita.');
      return;
    }

    const datosCita = { dueno, mascota, tipo, motivo, fecha, horario };

    try {
      if (editandoId === null) {
        await crearCita(datosCita);
      } else {
        await actualizarCita(editandoId, datosCita);
        const estadoOriginal = citas.find((c) => c.id === editandoId)?.estado;
        if (estado && estado !== estadoOriginal) {
          await cambiarEstadoCita(editandoId, estado);
        }
      }

      mostrarExito(editandoId === null
        ? `Cita creada correctamente para ${mascota} el ${fecha} a las ${horario}.`
        : `Cita actualizada correctamente para ${mascota}.`);
      setMostrarModal(false);
      setForm(FORM_VACIO);
      setEditandoId(null);
      cargarCitas();
    } catch (error) {
      Swal.fire({ icon: 'error', title: 'Error', text: error.message || 'No se pudo guardar la cita.', confirmButtonColor: '#1d6fa5' });
    }
  }

  function eliminarCita(cita) {
    Swal.fire({
      icon: 'warning',
      title: '¿Eliminar cita?',
      text: `Se eliminará la cita de ${cita.mascota} (${cita.dueno}) del ${cita.fecha}.`,
      showCancelButton: true,
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar',
      confirmButtonColor: '#c0392b',
      cancelButtonColor: '#1d6fa5',
    }).then((resultado) => {
      if (resultado.isConfirmed) {
        eliminarCitaApi(cita.id)
          .then(() => {
            mostrarExito('Cita eliminada correctamente.');
            cargarCitas();
          })
          .catch((error) => Swal.fire({ icon: 'error', title: 'Error', text: error.message || 'No se pudo eliminar la cita.', confirmButtonColor: '#1d6fa5' }));
      }
    });
  }

  const citasFiltradas = citas.filter((c) => {
    const texto = busqueda.trim().toLowerCase();
    if (!texto) return true;
    return c.dueno.toLowerCase().includes(texto) || c.mascota.toLowerCase().includes(texto);
  });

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
            <button type="button" className="btn btn-primary" onClick={abrirModalNueva}>
              + Nueva cita
            </button>
          </div>
        </header>

        <section className="card shadow-sm">
          <div className="card-body">
            <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
              <h2 className="h5 text-primary mb-0">Citas agendadas</h2>
              <input
                type="text"
                className="form-control"
                style={{ maxWidth: '280px' }}
                placeholder="Buscar por dueño o mascota..."
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
              />
            </div>

            <div className="table-responsive">
              <table className="table table-hover align-middle">
                <thead>
                  <tr>
                    <th>Mascota</th>
                    <th>Dueño</th>
                    <th>Tipo</th>
                    <th>Motivo</th>
                    <th>Fecha</th>
                    <th>Horario</th>
                    <th>Estado</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {citasFiltradas.map((cita) => (
                    <tr key={cita.id}>
                      <td>{cita.mascota}</td>
                      <td>{cita.dueno}</td>
                      <td>{cita.tipo}</td>
                      <td>{cita.motivo}</td>
                      <td>{cita.fecha}</td>
                      <td>{cita.horario}</td>
                      <td><span className={`badge ${badgeEstado(cita.estado)}`}>{cita.estado}</span></td>
                      <td>
                        <div className="d-flex gap-2">
                          <button type="button" className="btn btn-sm btn-outline-primary" onClick={() => abrirModalEditar(cita)}>
                            Editar
                          </button>
                          <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => eliminarCita(cita)}>
                            Eliminar
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {!cargando && citasFiltradas.length === 0 && (
                    <tr>
                      <td colSpan="8" className="text-center text-muted py-4">
                        No hay citas que coincidan con la búsqueda.
                      </td>
                    </tr>
                  )}
                  {cargando && (
                    <tr>
                      <td colSpan="8" className="text-center text-muted py-4">
                        Cargando citas...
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

      <div className={`modal fade ${mostrarModal ? 'show d-block' : ''}`} tabIndex="-1" role="dialog" aria-hidden={!mostrarModal}>
        <div className="modal-dialog modal-lg">
          <div className="modal-content">
            <div className="modal-header">
              <h2 className="h5 modal-title text-primary">{editandoId === null ? 'Nueva cita' : 'Editar cita'}</h2>
              <button type="button" className="btn-close" aria-label="Cerrar" onClick={cerrarModal}></button>
            </div>
            <div className="modal-body">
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
                    <label htmlFor="citaEstado" className="form-label">Estado</label>
                    <select
                      className="form-select"
                      id="citaEstado"
                      name="citaEstado"
                      value={form.estado}
                      onChange={actualizarCampo('estado')}
                      disabled={editandoId === null}
                      title={editandoId === null ? 'Las citas nuevas siempre se crean como Pendiente' : undefined}
                    >
                      <option value="PENDIENTE">Pendiente</option>
                      <option value="CONFIRMADA">Confirmada</option>
                      <option value="ATENDIDA">Atendida</option>
                      <option value="CANCELADA">Cancelada</option>
                    </select>
                  </div>
                  <div className="col-md-6">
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
                  <div className="col-md-6">
                    <label htmlFor="citaHorario" className="form-label">Horario disponible</label>
                    <select className="form-select" id="citaHorario" name="citaHorario" value={form.horario} onChange={actualizarCampo('horario')}>
                      <option value="">Selecciona un horario</option>
                      <option value="09:00:00">09:00 hrs</option>
                      <option value="09:30:00">09:30 hrs</option>
                      <option value="10:30:00">10:30 hrs</option>
                      <option value="11:00:00">11:00 hrs</option>
                      <option value="15:00:00">15:00 hrs</option>
                      <option value="16:30:00">16:30 hrs</option>
                    </select>
                  </div>
                </div>
              </form>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-outline-secondary" onClick={cerrarModal}>
                Cancelar
              </button>
              <button type="button" className="btn btn-primary" onClick={guardarCita}>
                {editandoId === null ? 'Crear cita' : 'Guardar cambios'}
              </button>
            </div>
          </div>
        </div>
      </div>
      {mostrarModal && <div className="modal-backdrop fade show"></div>}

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

      <footer className="text-center bg-primary text-white py-3 small">
        &copy; 2026 Veterinaria San Marcos
      </footer>
    </>
  );
}

export default Citas;
