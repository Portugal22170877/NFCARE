import Link from "next/link";

export default function MedicoLoginPage() {
  return (
    <div className="stack">
      <div className="form-card card">
        <div className="stack">
          <span className="eyebrow">Acceso médico</span>
          <h2 className="title">Ingresa a tu panel médico.</h2>
          <p className="muted">
            Usa tu correo profesional y cédula para validar tu identidad.
          </p>
        </div>
        <form className="form">
          <div className="field">
            <label className="field__label" htmlFor="medic-email">
              Correo profesional
            </label>
            <input
              id="medic-email"
              className="field__input"
              type="email"
              placeholder="medico@clinica.com"
            />
          </div>
          <div className="field">
            <label className="field__label" htmlFor="medic-license">
              Cédula o folio NFcare
            </label>
            <input
              id="medic-license"
              className="field__input"
              type="text"
              placeholder="NF-000000"
            />
          </div>
          <div className="field">
            <label className="field__label" htmlFor="medic-password">
              Contraseña
            </label>
            <input
              id="medic-password"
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
              Entrar como médico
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
