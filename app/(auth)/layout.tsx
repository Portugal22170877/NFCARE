import Link from "next/link";
import { BrandLogo } from "@/components/brand/brand-logo";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="auth-shell">
      <aside className="auth-shell__left">
        <BrandLogo />
        <div className="auth-panel">
          <span className="eyebrow">Acceso NFcare</span>
          <h1 className="title">Tu acceso clínico comienza aquí.</h1>
          <p className="muted">
            Accesos diferenciados para pacientes, médicos y administración con
            verificación segura y control centralizado.
          </p>
          <div className="grid-2">
            <div className="card" style={{ padding: "16px" }}>
              <div className="stat__value">+12K</div>
              <div className="stat__label">Pacientes activos</div>
            </div>
            <div className="card" style={{ padding: "16px" }}>
              <div className="stat__value">98%</div>
              <div className="stat__label">Validación exitosa</div>
            </div>
          </div>
        </div>
        <div className="card" style={{ padding: "20px" }}>
          <p className="muted">
            ¿Ya tienes cuenta?{" "}
            <Link href="/login" className="badge">
              Entrar ahora
            </Link>
          </p>
        </div>
      </aside>
      <section className="auth-shell__right">{children}</section>
    </div>
  );
}
