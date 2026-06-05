const tareas = [
  {
    id: 1,
    titulo: 'Preparar clase de React',
    descripcion: 'Revisar la guía paso a paso y preparar los ejemplos para la clase.',
    prioridad: 'Alta',
    completada: false,
    fecha: '2026-05-21',
    lista: 'Facultad'
  },
  {
    id: 2,
    titulo: 'Corregir actividades de JavaScript',
    descripcion: 'Revisar las entregas pendientes y registrar observaciones generales.',
    prioridad: 'Media',
    completada: true,
    fecha: '2026-05-22',
    lista: 'Facultad'
  },
  {
    id: 3,
    titulo: 'Comprar café para la oficina',
    descripcion: 'Pasar por el supermercado y reponer café, azúcar y filtros.',
    prioridad: 'Baja',
    completada: false,
    fecha: '2026-05-23',
    lista: 'Personal'
  },
  {
    id: 4,
    titulo: 'Revisar planificación semanal',
    descripcion: 'Ordenar prioridades y definir qué tareas pasan al próximo sprint personal.',
    prioridad: 'Alta',
    completada: false,
    fecha: '2026-05-24',
    lista: 'Organización'
  }
];

function ListaTareas() {
  return (
    <section className="mb-4">
      <div className="d-flex justify-content-between align-items-center mb3">
        <h2 className="h4 mb-0">Listado de tareas</h2>
        <a href="#" className="btn btn-outline-primary btn-sm">
          <i className="bi bi-plus-circle me-1"></i>
          Nueva tarea
        </a>
      </div>

      <div className="row g-3">
        {tareas.map((tarea) => (
          <div className="col-md-6" key={tarea.id}>
            <article
              className={`card task-card shadow-sm h-100
${tarea.completada ? 'completed' : ''}`}
            >
              <div className="card-body">
                <div className="d-flex justify-content-between align-itemsstart mb-2">
                  <h3
                    className={`h5 task-title ${tarea.completada ?
'completed' : ''}`}
                  >
                
                    {tarea.titulo}
                  </h3>

                  <span
                    className={`badge ${
                      tarea.prioridad === 'Alta'
                        ? 'priority-high'
                        : tarea.prioridad === 'Media'
                        ? 'priority-medium'
                        : 'priority-low'
                    }`}
                  >
                    {tarea.prioridad}
                  </span>
                </div>

                <p className="text-muted mb-3">{tarea.descripcion}</p>

                <div className="d-flex justify-content-between align-itemscenter small text-muted">
                  <span>
                    <i className="bi bi-calendar-event me-1"></i>
                    {tarea.fecha}
                  </span>

                  <span>
                    <i className="bi bi-folder me-1"></i>
                    {tarea.lista}
                  </span>
                </div>

                <div className="mt-3">
                  <span
                    className={`badge ${tarea.completada ? 'bg-success'
: 'bg-secondary'}`}
                  >
                    {tarea.completada ? 'Completada' : 'Pendiente'}
                  </span>
                </div>
              </div>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ListaTareas;