const patient = {
  name: "Lia Hernández",
  id: "NF-23891",
  age: "29 años",
  blood: "O+",
  risk: "Moderado",
};

const meds = ["Metformina 500mg", "Losartán 50mg", "Vitamina D"];

const allergies = ["Penicilina", "Mariscos", "Látex", "Polen"];

const history = [
  {
    title: "Consulta general",
    detail: "Se registró control de glucosa y presión arterial estable.",
  },
  {
    title: "Alergia reportada",
    detail: "Reacción leve a anestesia local en abril 2026.",
  },
  {
    title: "Solicitud de donación",
    detail: "Requerimiento O+ para cirugía programada.",
  },
];

const donors = [
  {
    name: "Ana Ruiz",
    type: "O+",
    city: "CDMX",
    status: "Disponible ahora",
  },
  {
    name: "Marco Díaz",
    type: "O+",
    city: "Toluca",
    status: "Disponible en 4h",
  },
  {
    name: "Fátima Torres",
    type: "O+",
    city: "Puebla",
    status: "En traslado",
  },
];

export default function MedicoDashboardPage() {
  return (
    <div className="stack">
      <section className="grid-2">
        <div className="card" style={{ padding: "24px" }}>
          <span className="eyebrow">Paciente actual</span>
          <h3 className="feature-card__title">{patient.name}</h3>
          <div className="chip-row" style={{ marginTop: "12px" }}>
            <span className="pill">ID {patient.id}</span>
            <span className="pill">{patient.age}</span>
            <span className="pill">Tipo {patient.blood}</span>
            <span className="pill">Riesgo {patient.risk}</span>
          </div>
          <div className="form-section" style={{ marginTop: "16px" }}>
            <strong>Notas rápidas</strong>
            <p className="muted">
              Síntomas respiratorios leves. Requiere seguimiento y control
              nutricional.
            </p>
          </div>
        </div>
        <div className="card" style={{ padding: "24px" }}>
          <span className="eyebrow">Nueva consulta</span>
          <h3 className="feature-card__title">Registrar diagnóstico</h3>
          <form className="form" style={{ marginTop: "12px" }}>
            <div className="field">
              <label className="field__label" htmlFor="dx">
                Diagnóstico principal
              </label>
              <input
                id="dx"
                className="field__input"
                type="text"
                placeholder="Ej. Anemia ferropénica"
              />
            </div>
            <div className="field">
              <label className="field__label" htmlFor="notes">
                Observaciones clínicas
              </label>
              <textarea
                id="notes"
                className="field__textarea"
                placeholder="Describe síntomas, evolución y plan de acción"
              />
            </div>
            <div className="form__actions">
              <button className="button button--primary" type="button">
                Guardar consulta
              </button>
              <button className="button button--outline" type="button">
                Programar seguimiento
              </button>
            </div>
          </form>
        </div>
      </section>

      <section className="grid-2">
        <div className="card" style={{ padding: "24px" }}>
          <h3 className="feature-card__title">Alergias y condiciones</h3>
          <div className="tag-list" style={{ marginTop: "12px" }}>
            {allergies.map((allergy) => (
              <span className="tag" key={allergy}>
                {allergy}
              </span>
            ))}
          </div>
          <div className="form-section" style={{ marginTop: "16px" }}>
            <strong>Condiciones crónicamente activas</strong>
            <p className="muted">Diabetes tipo 2, hipertensión leve.</p>
          </div>
        </div>
        <div className="card" style={{ padding: "24px" }}>
          <h3 className="feature-card__title">Medicamentos actuales</h3>
          <div className="timeline" style={{ marginTop: "12px" }}>
            {meds.map((med) => (
              <div className="timeline__item" key={med}>
                <strong>{med}</strong>
                <span className="muted">Última dosis: hoy 08:00</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="card" style={{ padding: "24px" }}>
        <h3 className="feature-card__title">Historial clínico</h3>
        <div className="timeline" style={{ marginTop: "16px" }}>
          {history.map((item) => (
            <div className="timeline__item" key={item.title}>
              <strong>{item.title}</strong>
              <span className="muted">{item.detail}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="card" style={{ padding: "24px" }}>
        <div className="grid-2" style={{ alignItems: "center" }}>
          <div className="stack">
            <span className="eyebrow">Donadores</span>
            <h3 className="feature-card__title">Buscar y solicitar donación</h3>
            <p className="muted">
              Filtra por tipo de sangre y disponibilidad. Envía solicitudes con
              un solo clic.
            </p>
          </div>
          <div className="chip-row">
            <span className="pill">Tipo O+</span>
            <span className="pill">Radio 20 km</span>
            <span className="pill">Urgente</span>
          </div>
        </div>
        <div className="grid-3" style={{ marginTop: "16px" }}>
          {donors.map((donor) => (
            <div className="request-card" key={donor.name}>
              <strong>{donor.name}</strong>
              <span className="muted">
                {donor.type} · {donor.city}
              </span>
              <span className="badge">{donor.status}</span>
              <button className="button button--primary" type="button">
                Enviar solicitud
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
