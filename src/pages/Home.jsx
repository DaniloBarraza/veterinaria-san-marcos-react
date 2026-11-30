import Sidebar from '../components/Sidebar';

function Home() {
  return (
    <>
      <div className="d-flex">

        <Sidebar />

        <main className="content flex-grow-1 p-5">
          <header className="text-center mb-5">
            <h1 className="text-primary fw-bold">¡Bienvenido/a!</h1>
            <p className="text-muted fs-5">Selecciona un módulo en el menú lateral para comenzar.</p>
          </header>

          <div className="row g-4 align-items-center">
            <section className="col-lg-6">
              <article className="card shadow-sm h-100">
                <img src="https://placehold.co/600x350/1d6fa5/ffffff?text=Veterinaria+San+Marcos" className="card-img-top" alt="Fachada de Veterinaria San Marcos" />
                <div className="card-body">
                  <h2 className="h5 text-primary">Sobre nosotros</h2>
                  <p className="card-text text-muted">
                    Veterinaria San Marcos atiende en Rancagua desde 2009. Contamos con 3 médicos
                    veterinarios, 1 técnico veterinario y 1 recepcionista, atendiendo un promedio
                    de 25 pacientes al día entre perros, gatos, conejos y aves.
                  </p>
                </div>
              </article>
            </section>

            <section className="col-lg-6">
              <article className="card shadow-sm h-100">
                <div className="card-body">
                  <h2 className="h5 text-primary mb-3">Video institucional</h2>
                  <div className="ratio ratio-16x9">
                    <video controls poster="https://placehold.co/600x350/0d3b66/ffffff?text=Video+institucional">
                      <source src="https://www.w3schools.com/html/mov_bbb.mp4" type="video/mp4" />
                      Tu navegador no soporta la reproducción de video.
                    </video>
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

export default Home;
