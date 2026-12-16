import { useEffect, useState } from 'react';
import Swal from 'sweetalert2';
import Sidebar from '../components/Sidebar';
import {
  obtenerVacunaciones,
  registrarVacuna,
  actualizarVacunacion,
  eliminarVacunacionApi,
} from '../services/vacunasService';

function mostrarAdvertencia(mensaje) {
  Swal.fire({ icon: 'warning', title: 'Faltan datos', text: mensaje, confirmButtonColor: '#1d6fa5' });
}

function mostrarExito(mensaje) {
  Swal.fire({ icon: 'success', title: 'Listo', text: mensaje, confirmButtonColor: '#1d6fa5' });
}

const FORM_VACIO = { mascota: '', dueno: '', tipo: '', fechaAplicacion: '', proximaDosis: '' };

function badgeEstado(estado) {
  switch (estado) {
    case 'VENCIDA':
      return 'bg-danger';
    case 'PROXIMA_A_VENCER':
      return 'bg-warning text-dark';
    default:
      return 'bg-success';
  }
}

function Vacunacion() {
  const [vacunaciones, setVacunaciones] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [form, setForm] = useState(FORM_VACIO);
  const [editandoId, setEditandoId] = useState(null);
  const [mostrarModal, setMostrarModal] = useState(false);

  function cargarVacunaciones() {
    setCargando(true);
    obtenerVacunaciones()
      .then((datos) => setVacunaciones(datos))
      .catch((error) => Swal.fire({ icon: 'error', title: 'Error', text: error.message || 'No se pudieron cargar las vacunaciones.', confirmButtonColor: '#1d6fa5' }))
      .finally(() => setCargando(false));
  }

  useEffect(() => {
    cargarVacunaciones();
  }, []);

  function actualizarCampo(campo) {
    return (e) => setForm((prev) => ({ ...prev, [campo]: e.target.value }));
  }

  function abrirModalNueva() {
    setForm(FORM_VACIO);
    setEditandoId(null);
    setMostrarModal(true);
  }

  function abrirModalEditar(vacunacion) {
    setForm({
      mascota: vacunacion.mascota,
      dueno: vacunacion.dueno || '',
      tipo: vacunacion.tipo,
      fechaAplicacion: vacunacion.fechaAplicacion,
      proximaDosis: vacunacion.proximaDosis,
    });
    setEditandoId(vacunacion.id);
    setMostrarModal(true);
  }

  function cerrarModal() {
    setMostrarModal(false);
  }

  async function guardarVacunacion() {
    const { mascota, tipo, fechaAplicacion, proximaDosis } = form;

    if (!mascota.trim() || !tipo || !fechaAplicacion || !proximaDosis) {
      mostrarAdvertencia('Completa mascota, tipo de vacuna, fecha de aplicación y próxima dosis.');
      return;
    }

    try {
      if (editandoId === null) {
        await registrarVacuna(form);
      } else {
        await actualizarVacunacion(editandoId, form);
      }

      mostrarExito(editandoId === null
        ? `Vacuna registrada correctamente para ${mascota}.`
        : `Registro de vacunación actualizado correctamente para ${mascota}.`);
      setMostrarModal(false);
      setForm(FORM_VACIO);
      setEditandoId(null);
      cargarVacunaciones();
    } catch (error) {
      Swal.fire({ icon: 'error', title: 'Error', text: error.message || 'No se pudo guardar el registro de vacunación.', confirmButtonColor: '#1d6fa5' });
    }
  }

  function eliminarVacunacion(vacunacion) {
    Swal.fire({
      icon: 'warning',
      title: '¿Eliminar registro?',
      text: `Se eliminará el registro de vacunación de ${vacunacion.mascota}.`,
      showCancelButton: true,
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar',
      confirmButtonColor: '#c0392b',
      cancelButtonColor: '#1d6fa5',
    }).then((resultado) => {
      if (resultado.isConfirmed) {
        eliminarVacunacionApi(vacunacion.id)
          .then(() => {
            mostrarExito('Registro de vacunación eliminado correctamente.');
            cargarVacunaciones();
          })
          .catch((error) => Swal.fire({ icon: 'error', title: 'Error', text: error.message || 'No se pudo eliminar el registro.', confirmButtonColor: '#1d6fa5' }));
      }
    });
  }

  return (
    <>
    <div className="d-flex">

      <Sidebar />

      <main className="content flex-grow-1 p-5">
        <header className="d-flex justify-content-between align-items-start mb-4 flex-wrap gap-3">
          <div>
            <h1 className="text-primary fw-bold mb-1">Módulo de Vacunación</h1>
            <p className="text-muted mb-0">
              Historial de vacunación digital: los dueños ya no dependen de recordar
              cuándo vence la próxima vacuna, ya que el sistema registra cada dosis
              y calcula automáticamente el estado de vencimiento.
            </p>
          </div>
          <button type="button" className="btn btn-primary" onClick={abrirModalNueva}>
            + Nueva vacuna
          </button>
        </header>

        <section className="card shadow-sm">
          <div className="card-body">
            <h2 className="h5 text-primary mb-3">Registros de vacunación</h2>
            <div className="table-responsive">
              <table className="table table-hover align-middle">
                <thead>
                  <tr>
                    <th>Mascota</th>
                    <th>Dueño</th>
                    <th>Vacuna</th>
                    <th>Aplicada</th>
                    <th>Próxima dosis</th>
                    <th>Estado</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {vacunaciones.map((v) => (
                    <tr key={v.id}>
                      <td>{v.mascota}</td>
                      <td>{v.dueno}</td>
                      <td>{v.tipo}</td>
                      <td>{v.fechaAplicacion}</td>
                      <td>{v.proximaDosis}</td>
                      <td><span className={`badge ${badgeEstado(v.estado)}`}>{v.estado}</span></td>
                      <td>
                        <div className="d-flex gap-2">
                          <button type="button" className="btn btn-sm btn-outline-primary" onClick={() => abrirModalEditar(v)}>
                            Editar
                          </button>
                          <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => eliminarVacunacion(v)}>
                            Eliminar
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {!cargando && vacunaciones.length === 0 && (
                    <tr>
                      <td colSpan="7" className="text-center text-muted py-4">
                        No hay registros de vacunación.
                      </td>
                    </tr>
                  )}
                  {cargando && (
                    <tr>
                      <td colSpan="7" className="text-center text-muted py-4">
                        Cargando vacunaciones...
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
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h2 className="h5 modal-title text-primary">{editandoId === null ? 'Nueva vacuna' : 'Editar vacunación'}</h2>
              <button type="button" className="btn-close" aria-label="Cerrar" onClick={cerrarModal}></button>
            </div>
            <div className="modal-body">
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
                  <label htmlFor="vacunaDueno" className="form-label">Dueño</label>
                  <input
                    type="text"
                    className="form-control"
                    id="vacunaDueno"
                    name="vacunaDueno"
                    autoComplete="name"
                    placeholder="Ej: Juan Pérez"
                    value={form.dueno}
                    onChange={actualizarCampo('dueno')}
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
              </form>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-outline-secondary" onClick={cerrarModal}>
                Cancelar
              </button>
              <button type="button" className="btn btn-primary" onClick={guardarVacunacion}>
                {editandoId === null ? 'Guardar vacuna' : 'Guardar cambios'}
              </button>
            </div>
          </div>
        </div>
      </div>
      {mostrarModal && <div className="modal-backdrop fade show"></div>}

      <footer className="text-center bg-primary text-white py-3 small">
        &copy; 2026 Veterinaria San Marcos
      </footer>
    </>
  );
}

export default Vacunacion;
