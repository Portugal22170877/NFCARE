import Link from "next/link";
import { BrandLogo } from "@/components/brand/brand-logo";

const navItems = [
  { href: "/dashboard/paciente", label: "Paciente", meta: "NFC" },
  { href: "/dashboard/medico", label: "Medico", meta: "Clinico" },
  { href: "/dashboard/admin", label: "Admin", meta: "Control" },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="dashboard">
      <aside className="sidebar">
        <BrandLogo />
        <nav className="sidebar__nav">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="sidebar__link">
              <span>{item.label}</span>
              <span className="badge">{item.meta}</span>
            </Link>
          ))}
        </nav>
        <div className="sidebar__foot">
          <strong>Mesa de trabajo demo</strong>
          <span className="muted">Perfil activo: Medico</span>
          <span className="muted">Ultima actualizacion: hoy</span>
        </div>
      </aside>

      <div className="dashboard__main">
        <header className="dashboard__header">
          <div className="stack" style={{ gap: "6px" }}>
            <span className="eyebrow">NFcare</span>
            <strong>Mesa de trabajo (demo)</strong>
          </div>
          <label className="search">
            <input
              className="search__input"
              type="search"
              placeholder="Buscar pacientes, registros..."
            />
          </label>
          <div className="top-nav__actions">
            <Link className="button button--outline" href="/login">
              Ver logins
            </Link>
            <Link className="button button--primary" href="/registro">
              Crear cuenta
            </Link>
          </div>
        </header>
        <main className="dashboard__content">{children}</main>
      </div>
    </div>
  );
}
