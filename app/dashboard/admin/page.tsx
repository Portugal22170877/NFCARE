const approvals = [
  {
    name: "Dr. Iván Pérez",
    detail: "Cédula 908721 · Cardiología",
    status: "Pendiente",
  },
  {
    name: "Dra. Elena Ruiz",
    detail: "Docs completos · Pediatría",
    status: "Validado por IA",
  },
  {
    name: "Dr. Pablo Neri",
    detail: "Faltan certificados",
    status: "Bloqueado",
  },
];

const controls = [
  {
    title: "Política de verificación",
    detail: "Requiere 2 documentos oficiales y carta laboral vigente.",
  },
  {
    title: "Alertas de urgencia",
    detail: "Notificar en menos de 5 minutos a donadores compatibles.",
  },
  {
    title: "Auditoría clínica",
    detail: "Guardar cambios de historiales por 24 meses.",
  },
];

const audit = [
  {
    event: "Solicitud enviada",
    detail: "Caso NF-23891 · Donador Ana Ruiz",
    time: "Hace 3 min",
  },
  {
    event: "Cambio de diagnóstico",
    detail: "Dra. Flores actualizó historial",
    time: "Hace 20 min",
  },
  {
    event: "Validación completada",
    detail: "Médico verificado: Dr. Iván Pérez",
    time: "Hace 1 h",
  },
];

export default function AdminDashboardPage() {
  return (
    <div className="stack">
      <section className="kpi-grid">
        <div className="card kpi-card">
          <span className="muted">Médicos activos</span>
          <strong className="stat__value">312</strong>
        </div>
        <div className="card kpi-card">
          <span className="muted">Verificaciones hoy</span>
          <strong className="stat__value">19</strong>
        </div>
        <div className="card kpi-card">
          <span className="muted">Solicitudes abiertas</span>
          <strong className="stat__value">54</strong>
        </div>
        <div className="card kpi-card">
          <span className="muted">Incidentes críticos</span>
          <strong className="stat__value">2</strong>
        </div>
      </section>

      <section className="grid-2">
        <div className="card" style={{ padding: "24px" }}>
          <h3 className="feature-card__title">Verificaciones pendientes</h3>
          <div className="table" style={{ marginTop: "16px" }}>
            {approvals.map((item) => (
              <div className="table__row" key={item.name}>
                <div>
                  <strong>{item.name}</strong>
                  <div className="muted">{item.detail}</div>
                </div>
                <span className="pill">{item.status}</span>
                <button className="button button--ghost" type="button">
                  Revisar
                </button>
              </div>
            ))}
          </div>
        </div>
        <div className="card" style={{ padding: "24px" }}>
          <h3 className="feature-card__title">Controles activos</h3>
          <div className="timeline" style={{ marginTop: "16px" }}>
            {controls.map((control) => (
              <div className="timeline__item" key={control.title}>
                <strong>{control.title}</strong>
                <span className="muted">{control.detail}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="card" style={{ padding: "24px" }}>
        <div className="grid-2" style={{ alignItems: "center" }}>
          <div className="stack">
            <span className="eyebrow">Ajustes globales</span>
            <h3 className="feature-card__title">Configuración de plataforma</h3>
            <p className="muted">
              Administra permisos, protocolos y niveles de acceso de cada
              usuario.
            </p>
          </div>
          <div className="chip-row">
            <span className="pill">Roles y permisos</span>
            <span className="pill">Políticas clínicas</span>
            <span className="pill">Integraciones</span>
          </div>
        </div>
      </section>

      <section className="card" style={{ padding: "24px" }}>
        <h3 className="feature-card__title">Bitácora reciente</h3>
        <div className="table" style={{ marginTop: "16px" }}>
          {audit.map((row) => (
            <div className="table__row" key={row.event}>
              <div>
                <strong>{row.event}</strong>
                <div className="muted">{row.detail}</div>
              </div>
              <span className="pill">{row.time}</span>
              <button className="button button--ghost" type="button">
                Ver
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
