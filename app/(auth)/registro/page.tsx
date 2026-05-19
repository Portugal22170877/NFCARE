import Link from "next/link";

export default function RegistroPage() {
  return (
    <div className="stack">
      <div className="form-card card">
        <div className="stack">
          <span className="eyebrow">Registro NFcare</span>
          <h2 className="title">Crea tu cuenta profesional.</h2>
          <p className="muted">
            Selecciona si eres medico o admin. El perfil paciente se consulta
            por NFC sin registro directo.
          </p>
        </div>
        <form className="form">
          <div className="form-section">
            <h3 className="feature-card__title">Cuenta principal</h3>
            <div className="form__row">
              <div className="field">
                <label className="field__label" htmlFor="first-name">
                  Nombre
                </label>
                <input
                  id="first-name"
                  className="field__input"
                  type="text"
                  placeholder="Nadia"
                />
              </div>
              <div className="field">
                <label className="field__label" htmlFor="last-name">
                  Apellidos
                </label>
                <input
                  id="last-name"
                  className="field__input"
                  type="text"
                  placeholder="Flores"
                />
              </div>
            </div>
            <div className="form__row">
              <div className="field">
                <label className="field__label" htmlFor="email">
                  Correo
                </label>
                <input
                  id="email"
                  className="field__input"
                  type="email"
                  placeholder="nombre@correo.com"
                />
              </div>
              <div className="field">
                <label className="field__label" htmlFor="phone">
                  Telefono
                </label>
                <input
                  id="phone"
                  className="field__input"
                  type="tel"
                  placeholder="(55) 1234 5678"
                />
              </div>
            </div>
            <div className="form__row">
              <div className="field">
                <label className="field__label" htmlFor="password">
                  Contrasena
                </label>
                <input
                  id="password"
                  className="field__input"
                  type="password"
                  placeholder="Minimo 8 caracteres"
                />
              </div>
              <div className="field">
                <label className="field__label" htmlFor="role">
                  Tipo de usuario
                </label>
                <select id="role" className="field__select" defaultValue="">
                  <option value="" disabled>
                    Selecciona una opcion
                  </option>
                  <option>Medico</option>
                  <option>Admin</option>
                </select>
              </div>
            </div>
          </div>

          <div className="form-section">
            <h3 className="feature-card__title">Datos medicos</h3>
            <div className="form__row">
              <div className="field">
                <label className="field__label" htmlFor="license">
                  Cedula profesional
                </label>
                <input
                  id="license"
                  className="field__input"
                  type="text"
                  placeholder="00000000"
                />
              </div>
              <div className="field">
                <label className="field__label" htmlFor="specialty">
                  Especialidad
                </label>
                <input
                  id="specialty"
                  className="field__input"
                  type="text"
                  placeholder="Medicina interna"
                />
              </div>
            </div>
            <div className="form__row">
              <div className="field">
                <label className="field__label" htmlFor="clinic">
                  Clinica u hospital
                </label>
                <input
                  id="clinic"
                  className="field__input"
                  type="text"
                  placeholder="Hospital General"
                />
              </div>
              <div className="field">
                <label className="field__label" htmlFor="city">
                  Ciudad
                </label>
                <input
                  id="city"
                  className="field__input"
                  type="text"
                  placeholder="Ciudad de Mexico"
                />
              </div>
            </div>
          </div>

          <div className="form-section">
            <h3 className="feature-card__title">Acceso admin</h3>
            <div className="form__row">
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
                <label className="field__label" htmlFor="admin-code">
                  Codigo de acceso
                </label>
                <input
                  id="admin-code"
                  className="field__input"
                  type="text"
                  placeholder="NF-ADM-0001"
                />
              </div>
            </div>
          </div>

          <div className="form-section">
            <h3 className="feature-card__title">Consentimiento</h3>
            <label className="pill" style={{ justifyContent: "flex-start" }}>
              <input type="checkbox" />
              Acepto terminos, privacidad y uso de datos clinicos.
            </label>
            <label className="pill" style={{ justifyContent: "flex-start" }}>
              <input type="checkbox" />
              Confirmo que la informacion proporcionada es verdadera.
            </label>
          </div>

          <div className="form__actions">
            <button className="button button--primary" type="button">
              Enviar registro
            </button>
            <Link className="button button--outline" href="/dashboard">
              Ver mesas de trabajo
            </Link>
            <Link className="button button--ghost" href="/login">
              Ya tengo cuenta
            </Link>
          </div>
        </form>
      </div>

      <div className="form-card card">
        <h3 className="feature-card__title">Despues del registro</h3>
        <p className="muted">
          Una vez aprobado tu perfil, accedes a la mesa de trabajo segun tu rol
          y puedes iniciar operaciones.
        </p>
        <div className="chip-row">
          <span className="pill">Validacion documental</span>
          <span className="pill">Acceso por rol</span>
          <span className="pill">Mesa de trabajo</span>
        </div>
        <div className="form__actions">
          <Link className="button button--primary" href="/dashboard/medico">
            Ver mesa medico
          </Link>
          <Link className="button button--outline" href="/dashboard/admin">
            Ver mesa admin
          </Link>
          <Link className="button button--ghost" href="/dashboard/paciente">
            Ver mesa paciente
          </Link>
        </div>
      </div>
    </div>
  );
}
