const patient = {
  name: "Lia Hernández",
  id: "NF-23891",
  age: "29 años",
  blood: "O+",
  status: "Activo",
  lastScan: "Hace 2 min",
};

const alerts = ["Alergia severa a penicilina", "No apto: ibuprofeno"];

const allergies = ["Penicilina", "Mariscos", "Látex", "Polen"];

const notAllowed = ["Ibuprofeno", "Amoxicilina", "Diclofenaco"];

const meds = ["Metformina 500mg", "Losartán 50mg", "Vitamina D"];

export default function PacienteDashboardPage() {
  return (
    <div className="stack">
      <section className="grid-2">
        <div className="card" style={{ padding: "24px" }}>
          <span className="eyebrow">NFC paciente</span>
          <h3 className="feature-card__title">{patient.name}</h3>
          <p className="muted">ID {patient.id}</p>
          <div className="chip-row" style={{ marginTop: "12px" }}>
            <span className="pill">{patient.age}</span>
            <span className="pill">Tipo {patient.blood}</span>
            <span className="pill">Estado {patient.status}</span>
            <span className="pill">Escaneo {patient.lastScan}</span>
          </div>
          <div className="form__actions" style={{ marginTop: "16px" }}>
            <button className="button button--primary" type="button">
              Escanear NFC
            </button>
            <button className="button button--outline" type="button">
              Ver expediente
            </button>
          </div>
        </div>
        <div className="card" style={{ padding: "24px" }}>
          <span className="eyebrow">Alertas clinicas</span>
          <div className="timeline" style={{ marginTop: "12px" }}>
            {alerts.map((alert) => (
              <div className="timeline__item" key={alert}>
                <strong>{alert}</strong>
                <span className="muted">
                  Confirmado en los ultimos 30 dias.
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="grid-2">
        <div className="card" style={{ padding: "24px" }}>
          <h3 className="feature-card__title">Alergias registradas</h3>
          <div className="tag-list" style={{ marginTop: "12px" }}>
            {allergies.map((allergy) => (
              <span className="tag" key={allergy}>
                {allergy}
              </span>
            ))}
          </div>
          <div className="form-section" style={{ marginTop: "16px" }}>
            <strong>Tipo de sangre</strong>
            <p className="muted">{patient.blood}</p>
          </div>
        </div>
        <div className="card" style={{ padding: "24px" }}>
          <h3 className="feature-card__title">Medicamentos no aptos</h3>
          <div className="tag-list" style={{ marginTop: "12px" }}>
            {notAllowed.map((item) => (
              <span className="tag" key={item}>
                {item}
              </span>
            ))}
          </div>
          <div className="form-section" style={{ marginTop: "16px" }}>
            <strong>Medicamentos actuales</strong>
            <div className="timeline" style={{ marginTop: "10px" }}>
              {meds.map((med) => (
                <div className="timeline__item" key={med}>
                  <strong>{med}</strong>
                  <span className="muted">Ultima dosis: hoy 08:00</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="card" style={{ padding: "24px" }}>
        <div className="grid-2" style={{ alignItems: "center" }}>
          <div className="stack">
            <span className="eyebrow">Contacto de emergencia</span>
            <h3 className="feature-card__title">Sofia Hernandez</h3>
            <p className="muted">Madre · (55) 4421 9900</p>
          </div>
          <div className="chip-row">
            <span className="pill">Prioridad alta</span>
            <span className="pill">Notificar por SMS</span>
            <span className="pill">Hospital General</span>
          </div>
        </div>
      </section>
    </div>
  );
}
