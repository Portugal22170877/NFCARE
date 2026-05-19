import Link from "next/link";

export default function AdminLoginPage() {
  return (
    <div className="stack">
      <div className="form-card card">
        <div className="stack">
          <span className="eyebrow">Acceso admin</span>
          <h2 className="title">Accede al panel administrativo.</h2>
          <p className="muted">
            Ingresa con tu correo corporativo y el código de acceso asignado.
          </p>
        </div>
        <form className="form">
          <div className="field">
            <label className="field__label" htmlFor="admin-email">
              Correo corporativo
            </label>
            <input
              id="admin-email"
              className="field__input"
              type="email"
              placeholder="admin@nfcare.com"
            />
          </div>
          <div className="field">
            <label className="field__label" htmlFor="admin-password">
              Contraseña
            </label>
            <input
              id="admin-password"
              className="field__input"
              type="password"
              placeholder="••••••••"
            />
          </div>
          <div className="field">
            <label className="field__label" htmlFor="admin-code">
              Código de acceso
            </label>
            <input
              id="admin-code"
              className="field__input"
              type="text"
              placeholder="NF-ADM-0001"
            />
          </div>
          <label className="pill" style={{ justifyContent: "flex-start" }}>
            <input type="checkbox" /> Recordarme en este dispositivo
          </label>
          <div className="form__actions">
            <button className="button button--primary" type="button">
              Entrar como admin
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
