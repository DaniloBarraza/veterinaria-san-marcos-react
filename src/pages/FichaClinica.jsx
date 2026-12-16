import { useEffect, useState } from 'react';
import Swal from 'sweetalert2';
import Sidebar from '../components/Sidebar';
import {
  obtenerFichasClinicas,
  crearFichaClinica,
  actualizarFichaClinica,
  eliminarFichaClinicaApi,
} from '../services/fichasClinicasService';

function mostrarAdvertencia(mensaje) {
  Swal.fire({ icon: 'warning', title: 'Faltan datos', text: mensaje, confirmButtonColor: '#1d6fa5' });
}

function mostrarExito(mensaje) {
  Swal.fire({ icon: 'success', title: 'Listo', text: mensaje, confirmButtonColor: '#1d6fa5' });
}

const FORM_VACIO = {
  mascota: '', dueno: '', especie: '', raza: '', edad: '',
  diagnostico: '', medicamentos: '', proximoControl: '',
};

function FichaClinica() {
  const [fichas, setFichas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [busqueda, setBusqueda] = useState('');
  const [form, setForm] = useState(FORM_VACIO);
  const [editandoId, setEditandoId] = useState(null);
  const [mostrarModal, setMostrarModal] = useState(false);

  function cargarFichas() {
    setCargando(true);
    obtenerFichasClinicas()
      .then((datos) => setFichas(datos))
      .catch((error) => Swal.fire({ icon: 'error', title: 'Error', text: error.message || 'No se pudieron cargar las fichas clínicas.', confirmButtonColor: '#1d6fa5' }))
      .finally(() => setCargando(false));
  }

  useEffect(() => {
    cargarFichas();
  }, []);

  function actualizarCampo(campo) {
    return (e) => setForm((prev) => ({ ...prev, [campo]: e.target.value }));
  }

  function abrirModalNueva() {
    setForm(FORM_VACIO);
    setEditandoId(null);
    setMostrarModal(true);
  }

  function abrirModalEditar(ficha) {
    setForm({
      mascota: ficha.mascota,
      dueno: ficha.dueno,
      especie: ficha.especie || '',
      raza: ficha.raza || '',
      edad: ficha.edad || '',
      diagnostico: ficha.diagnostico,
      medicamentos: ficha.medicamentos,
      proximoControl: ficha.proximoControl,
    });
    setEditandoId(ficha.id);
    setMostrarModal(true);
  }

  function cerrarModal() {
    setMostrarModal(false);
  }

  async function guardarFicha() {
    const { mascota, dueno, diagnostico, medicamentos, proximoControl } = form;

    if (!mascota.trim() || !dueno.trim() || !diagnostico.trim() || !medicamentos.trim() || !proximoControl) {
      mostrarAdvertencia('Completa mascota, dueño, diagnóstico, medicamentos y el próximo control.');
      return;
    }

    try {
      if (editandoId === null) {
        await crearFichaClinica(form);
      } else {
        await actualizarFichaClinica(editandoId, form);
      }

      mostrarExito(editandoId === null
        ? `Ficha clínica creada correctamente para ${mascota}.`
        : `Ficha clínica actualizada correctamente para ${mascota}.`);
      setMostrarModal(false);
      setForm(FORM_VACIO);
      setEditandoId(null);
      cargarFichas();
    } catch (error) {
      Swal.fire({ icon: 'error', title: 'Error', text: error.message || 'No se pudo guardar la ficha clínica.', confirmButtonColor: '#1d6fa5' });
    }
  }

  function eliminarFicha(ficha) {
    Swal.fire({
      icon: 'warning',
      title: '¿Eliminar ficha?',
      text: `Se eliminará la ficha clínica de ${ficha.mascota} (${ficha.dueno}).`,
      showCancelButton: true,
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar',
      confirmButtonColor: '#c0392b',
      cancelButtonColor: '#1d6fa5',
    }).then((resultado) => {
      if (resultado.isConfirmed) {
        eliminarFichaClinicaApi(ficha.id)
          .then(() => {
            mostrarExito('Ficha clínica eliminada correctamente.');
            cargarFichas();
          })
          .catch((error) => Swal.fire({ icon: 'error', title: 'Error', text: error.message || 'No se pudo eliminar la ficha.', confirmButtonColor: '#1d6fa5' }));
      }
    });
  }

  const fichasFiltradas = fichas.filter((f) => {
    const texto = busqueda.trim().toLowerCase();
    if (!texto) return true;
    return f.dueno.toLowerCase().includes(texto) || f.mascota.toLowerCase().includes(texto);
  });

  return (
    <>
    <div className="d-flex">

      <Sidebar />

      <main className="content flex-grow-1 p-5">
        <header className="d-flex justify-content-between align-items-start mb-4 flex-wrap gap-3">
          <div>
            <h1 className="text-primary fw-bold mb-1">Módulo de Ficha Clínica</h1>
            <p className="text-muted mb-0">
              Historial digital del paciente: reemplaza el archivador físico, evita fichas
              dañadas o extraviadas y permite que más de un veterinario consulte la ficha
              al mismo tiempo desde cualquier dispositivo.
            </p>
          </div>
          <button type="button" className="btn btn-primary" onClick={abrirModalNueva}>
            + Nueva ficha
          </button>
        </header>

        <section className="card shadow-sm">
          <div className="card-body">
            <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
              <h2 className="h5 text-primary mb-0">Fichas clínicas registradas</h2>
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
                    <th>Especie</th>
                    <th>Diagnóstico</th>
                    <th>Próximo control</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {fichasFiltradas.map((ficha) => (
                    <tr key={ficha.id}>
                      <td>{ficha.mascota}</td>
                      <td>{ficha.dueno}</td>
                      <td>{ficha.especie}</td>
                      <td>{ficha.diagnostico}</td>
                      <td>{ficha.proximoControl}</td>
                      <td>
                        <div className="d-flex gap-2">
                          <button type="button" className="btn btn-sm btn-outline-primary" onClick={() => abrirModalEditar(ficha)}>
                            Editar
                          </button>
                          <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => eliminarFicha(ficha)}>
                            Eliminar
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {!cargando && fichasFiltradas.length === 0 && (
                    <tr>
                      <td colSpan="6" className="text-center text-muted py-4">
                        No hay fichas clínicas que coincidan con la búsqueda.
                      </td>
                    </tr>
                  )}
                  {cargando && (
                    <tr>
                      <td colSpan="6" className="text-center text-muted py-4">
                        Cargando fichas clínicas...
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
              <h2 className="h5 modal-title text-primary">{editandoId === null ? 'Nueva ficha clínica' : 'Editar ficha clínica'}</h2>
              <button type="button" className="btn-close" aria-label="Cerrar" onClick={cerrarModal}></button>
            </div>
            <div className="modal-body">
              <form>
                <div className="row g-3">
                  <div className="col-md-6">
                    <label htmlFor="fichaMascota" className="form-label">Nombre de la mascota</label>
                    <input
                      type="text"
                      className="form-control"
                      id="fichaMascota"
                      name="fichaMascota"
                      autoComplete="off"
                      placeholder="Ej: Firulais"
                      value={form.mascota}
                      onChange={actualizarCampo('mascota')}
                    />
                  </div>
                  <div className="col-md-6">
                    <label htmlFor="fichaDueno" className="form-label">Dueño</label>
                    <input
                      type="text"
                      className="form-control"
                      id="fichaDueno"
                      name="fichaDueno"
                      autoComplete="name"
                      placeholder="Ej: Juan Pérez"
                      value={form.dueno}
                      onChange={actualizarCampo('dueno')}
                    />
                  </div>
                  <div className="col-md-4">
                    <label htmlFor="fichaEspecie" className="form-label">Especie</label>
                    <input
                      type="text"
                      className="form-control"
                      id="fichaEspecie"
                      name="fichaEspecie"
                      placeholder="Ej: Perro"
                      value={form.especie}
                      onChange={actualizarCampo('especie')}
                    />
                  </div>
                  <div className="col-md-4">
                    <label htmlFor="fichaRaza" className="form-label">Raza</label>
                    <input
                      type="text"
                      className="form-control"
                      id="fichaRaza"
                      name="fichaRaza"
                      placeholder="Ej: Mestizo"
                      value={form.raza}
                      onChange={actualizarCampo('raza')}
                    />
                  </div>
                  <div className="col-md-4">
                    <label htmlFor="fichaEdad" className="form-label">Edad</label>
                    <input
                      type="text"
                      className="form-control"
                      id="fichaEdad"
                      name="fichaEdad"
                      placeholder="Ej: 3 años"
                      value={form.edad}
                      onChange={actualizarCampo('edad')}
                    />
                  </div>
                  <div className="col-md-6">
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
                  <div className="col-md-6">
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
                  <div className="col-md-6">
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
                </div>
              </form>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-outline-secondary" onClick={cerrarModal}>
                Cancelar
              </button>
              <button type="button" className="btn btn-primary" onClick={guardarFicha}>
                {editandoId === null ? 'Crear ficha' : 'Guardar cambios'}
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

export default FichaClinica;
