import Link from "next/link";

export default function NotFound() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "var(--spacing-lg)",
        textAlign: "center",
        backgroundColor: "var(--color-paper)",
      }}
    >
      <h1 style={{ fontSize: "3rem", marginBottom: "var(--spacing-md)" }}>
        404
      </h1>
      <h2 style={{ fontSize: "1.5rem", marginBottom: "var(--spacing-lg)" }}>
        Página no encontrada
      </h2>
      <p
        style={{
          color: "var(--color-text-light)",
          marginBottom: "var(--spacing-2xl)",
          maxWidth: "500px",
        }}
      >
        Lo sentimos, el trabajo que buscas no existe en nuestro portfolio.
      </p>
      <Link
        href="/"
        style={{
          display: "inline-block",
          backgroundColor: "var(--color-navy)",
          color: "var(--color-paper)",
          padding: "var(--spacing-md) var(--spacing-2xl)",
          borderRadius: "var(--radius-md)",
          textDecoration: "none",
          fontWeight: "600",
        }}
      >
        ← Volver a inicio
      </Link>
    </div>
  );
}
