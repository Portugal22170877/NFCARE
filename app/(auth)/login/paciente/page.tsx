import Link from "next/link";

export default function PacienteLoginPage() {
  return (
    <div className="stack">
      <div className="form-card card">
        <div className="stack">
          <span className="eyebrow">Acceso paciente</span>
          <h2 className="title">Ingresa a tu cuenta de paciente.</h2>
          <p className="muted">
            Consulta tu historial y solicitudes activas desde un solo lugar.
          </p>
        </div>
        <form className="form">
          <div className="field">
            <label className="field__label" htmlFor="patient-email">
              Correo o teléfono
            </label>
            <input
              id="patient-email"
              className="field__input"
              type="text"
              placeholder="nombre@correo.com"
            />
          </div>
          <div className="field">
            <label className="field__label" htmlFor="patient-password">
              Contraseña
            </label>
            <input
              id="patient-password"
              className="field__input"
              type="password"
              placeholder="••••••••"
            />
          </div>
          <label className="pill" style={{ justifyContent: "flex-start" }}>
            <input type="checkbox" /> Recordarme en este dispositivo
          </label>
          <div className="form__actions">
            <button className="button button--primary" type="button">
              Entrar como paciente
            </button>
            <Link className="button button--ghost" href="/login">
              Cambiar tipo de acceso
            </Link>
            <Link className="button button--outline" href="#">
              Recuperar acceso
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
