import Link from "next/link";

const roles = [
  {
    title: "Paciente",
    description: "Accede a tu historial y seguimiento clínico.",
    href: "/login/paciente",
    cta: "Entrar como paciente",
  },
  {
    title: "Médico",
    description: "Ingresa con credenciales profesionales verificadas.",
    href: "/login/medico",
    cta: "Entrar como médico",
  },
  {
    title: "Admin",
    description: "Controla accesos y operaciones centrales.",
    href: "/login/admin",
    cta: "Entrar como admin",
  },
];

export default function LoginPage() {
  return (
    <div className="stack">
      <div className="form-card card">
        <div className="stack">
          <span className="eyebrow">Acceso NFcare</span>
          <h2 className="title">Selecciona tu tipo de usuario.</h2>
          <p className="muted">
            Cada perfil tiene su propio login con validación dedicada.
          </p>
        </div>
        <div className="grid-3" style={{ marginTop: "24px" }}>
          {roles.map((role) => (
            <article className="card feature-card" key={role.title}>
              <h3 className="feature-card__title">{role.title}</h3>
              <p className="muted">{role.description}</p>
              <Link className="button button--primary" href={role.href}>
                {role.cta}
              </Link>
            </article>
          ))}
        </div>
      </div>
      <div className="form-card card">
        <h3 className="feature-card__title">Soporte de acceso</h3>
        <p className="muted">
          Si necesitas recuperar tu cuenta, contacta a soporte o solicita ayuda
          desde el canal oficial.
        </p>
        <div className="form__actions">
          <Link className="button button--outline" href="#">
            Recuperar acceso
          </Link>
          <Link className="button button--ghost" href="#">
            Contactar soporte
          </Link>
        </div>
      </div>
    </div>
  );
}
