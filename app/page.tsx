import Link from "next/link";
import { BrandLogo } from "@/components/brand/brand-logo";

const highlights = [
  {
    title: "Registro guiado",
    description:
      "Define el tipo de usuario y completa los datos clave de tu cuenta.",
  },
  {
    title: "Mesa de trabajo clara",
    description:
      "Visualiza la operación desde la creación de cuenta hasta la gestión.",
  },
  {
    title: "Acceso seguro",
    description:
      "Logins dedicados para pacientes, médicos y administración.",
  },
];

const access = [
  {
    title: "Paciente",
    description: "Acceso a historial y seguimiento clínico.",
    href: "/login/paciente",
    cta: "Acceso paciente",
  },
  {
    title: "Médico",
    description: "Ingreso con credenciales profesionales verificadas.",
    href: "/login/medico",
    cta: "Acceso médico",
  },
  {
    title: "Admin",
    description: "Control operativo y supervisión de accesos.",
    href: "/login/admin",
    cta: "Acceso admin",
  },
];

const workspaces = [
  {
    title: "Mesa paciente (NFC)",
    description:
      "Datos básicos, alergias y medicamentos no aptos al escanear.",
    href: "/dashboard/paciente",
    cta: "Ver mesa paciente",
  },
  {
    title: "Mesa médico",
    description:
      "Registro clínico, diagnósticos y búsqueda de donadores.",
    href: "/dashboard/medico",
    cta: "Ver mesa médico",
  },
  {
    title: "Mesa admin",
    description: "Visión global de solicitudes, validaciones y control.",
    href: "/dashboard/admin",
    cta: "Ver mesa admin",
  },
];

const stats = [
  { label: "Solicitudes activas", value: "142" },
  { label: "Médicos verificados", value: "1,280" },
  { label: "Tiempo promedio", value: "24 h" },
];

export default function Home() {
  return (
    <div className="page">
      <div className="page-bg">
        <span className="orb orb--one" />
        <span className="orb orb--two" />
      </div>
      <div className="container stack">
        <header className="top-nav">
          <BrandLogo />
          <nav className="top-nav__links">
            <Link href="/registro">Registro</Link>
            <Link href="/login">Accesos</Link>
            <Link href="/dashboard">Mesas</Link>
          </nav>
          <div className="top-nav__actions">
            <Link className="button button--ghost" href="/login">
              Ver accesos
            </Link>
            <Link className="button button--primary" href="/registro">
              Crear cuenta
            </Link>
          </div>
        </header>

        <main className="stack">
          <section className="hero">
            <div className="hero__content">
              <span className="badge">Registro y mesa de trabajo</span>
              <h1 className="title">
                De la creación de cuenta a la operación clínica.
              </h1>
              <p className="hero__lead">
                Presenta el flujo completo: registro, accesos por rol y mesa de
                trabajo para cada usuario.
              </p>
              <div className="hero__actions">
                <Link className="button button--primary" href="/registro">
                  Crear cuenta
                </Link>
                <Link className="button button--outline" href="/login">
                  Ver logins
                </Link>
                <Link className="button button--ghost" href="/dashboard">
                  Ver mesas
                </Link>
              </div>
              <div className="chip-row">
                <span className="pill">Registro guiado</span>
                <span className="pill">Logins por rol</span>
                <span className="pill">Mesa de trabajo</span>
              </div>
            </div>
            <div className="card hero__panel card--glass">
              <span className="eyebrow">Estado NFcare</span>
              <h2 className="subtitle">
                Un panel que refleja confianza y respuesta inmediata.
              </h2>
              <div className="stat-grid">
                {stats.map((stat) => (
                  <div className="stat" key={stat.label}>
                    <div className="stat__value">{stat.value}</div>
                    <div className="stat__label">{stat.label}</div>
                  </div>
                ))}
              </div>
              <div className="card" style={{ padding: "16px" }}>
                <p className="muted">
                  Las solicitudes prioritarias se envían a donadores compatibles
                  en menos de 10 minutos.
                </p>
              </div>
            </div>
          </section>

          <section className="feature-grid grid-3">
            {highlights.map((item) => (
              <article className="card feature-card" key={item.title}>
                <h3 className="feature-card__title">{item.title}</h3>
                <p className="muted">{item.description}</p>
              </article>
            ))}
          </section>

          <section className="grid-3">
            {access.map((item) => (
              <article className="card feature-card" key={item.title}>
                <h3 className="feature-card__title">{item.title}</h3>
                <p className="muted">{item.description}</p>
                <Link className="button button--primary" href={item.href}>
                  {item.cta}
                </Link>
              </article>
            ))}
          </section>

          <section className="card" style={{ padding: "32px" }}>
            <div className="stack">
              <span className="eyebrow">Mesas de trabajo</span>
              <h2 className="title">Visualiza cada mesa por perfil.</h2>
              <p className="muted">
                Demo de la informacion que veria cada rol despues del registro.
              </p>
              <div className="grid-3" style={{ marginTop: "16px" }}>
                {workspaces.map((item) => (
                  <article className="card feature-card" key={item.title}>
                    <h3 className="feature-card__title">{item.title}</h3>
                    <p className="muted">{item.description}</p>
                    <Link className="button button--primary" href={item.href}>
                      {item.cta}
                    </Link>
                  </article>
                ))}
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
