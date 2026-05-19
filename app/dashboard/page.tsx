import Link from "next/link";

const boards = [
  {
    title: "Mesa paciente (NFC)",
    description:
      "Vista rapida con alergias, medicamentos no aptos y tipo de sangre.",
    href: "/dashboard/paciente",
  },
  {
    title: "Mesa medico",
    description:
      "Registro clinico, diagnosticos y busqueda de donadores.",
    href: "/dashboard/medico",
  },
  {
    title: "Mesa admin",
    description: "Control global de operaciones y validaciones.",
    href: "/dashboard/admin",
  },
];

export default function DashboardHomePage() {
  return (
    <div className="stack">
      <section className="card" style={{ padding: "24px" }}>
        <span className="eyebrow">Mesas de trabajo</span>
        <h2 className="title">Selecciona una vista.</h2>
        <p className="muted">
          Este dashboard es una demo del flujo despues del registro.
        </p>
      </section>

      <section className="grid-3">
        {boards.map((board) => (
          <article className="card feature-card" key={board.title}>
            <h3 className="feature-card__title">{board.title}</h3>
            <p className="muted">{board.description}</p>
            <Link className="button button--primary" href={board.href}>
              Ver mesa
            </Link>
          </article>
        ))}
      </section>
    </div>
  );
}
