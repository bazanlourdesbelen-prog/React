const tareas = [
  { id: 1, prioridad: 'Alta', completada: false },
  { id: 2, prioridad: 'Media', completada: true },
  { id: 3, prioridad: 'Baja', completada: false },
  { id: 4, prioridad: 'Alta', completada: false }
];

function PanelResumen() {
  const totalTareas = tareas.length;

  const tareasCompletadas = tareas.filter(
    (tarea) => tarea.completada
  ).length;

  const tareasPendientes = totalTareas - tareasCompletadas;

  const tareasAltaPrioridad = tareas.filter(
    (tarea) => tarea.prioridad === 'Alta'
  ).length;

  return (
    <section className="row g-3 mb-4" aria-label="Resumen de tareas">
      <div className="col-md-3">
        <div className="card summary-card shadow-sm">
          <div className="card-body">
            <p className="text-muted mb-1">Total</p>
            <h2 className="mb-0">{totalTareas}</h2>
          </div>
        </div>
      </div>

      <div className="col-md-3">
        <div className="card summary-card shadow-sm">
          <div className="card-body">
            <p className="text-muted mb-1">Pendientes</p>
            <h2 className="mb-0">{tareasPendientes}</h2>
          </div>
        </div>
      </div>

      <div className="col-md-3">
        <div className="card summary-card shadow-sm">
          <div className="card-body">
            <p className="text-muted mb-1">Completadas</p>
            <h2 className="mb-0">{tareasCompletadas}</h2>
          </div>
        </div>
      </div>

      <div className="col-md-3">
        <div className="card summary-card shadow-sm">
          <div className="card-body">
            <p className="text-muted mb-1">Prioridad alta</p>
            <h2 className="mb-0">{tareasAltaPrioridad}</h2>
          </div>
        </div>
      </div>
    </section>
  );
}

export default PanelResumen;