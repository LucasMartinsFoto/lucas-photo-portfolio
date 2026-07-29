"use client";

export default function FloatingWhatsApp({ photographer }: { photographer: any }) {
  const whatsappLink = `https://wa.me/${photographer.whatsapp.replace(/[^\d]/g, "")}?text=Hola%20Lucas,%20me%20interesa%20tus%20servicios%20de%20fotografía.`;

  return (
    <a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        position: "fixed",
        bottom: "2rem",
        right: "2rem",
        width: "60px",
        height: "60px",
        backgroundColor: "var(--color-wine)",
        borderRadius: "50%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "1.8rem",
        boxShadow: "0 4px 12px rgba(26, 35, 50, 0.15)",
        transition: "all 300ms ease",
        zIndex: 98,
        textDecoration: "none",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.backgroundColor = "var(--color-navy)";
        e.currentTarget.style.transform = "translateY(-4px)";
        e.currentTarget.style.boxShadow = "0 8px 20px rgba(26, 35, 50, 0.2)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.backgroundColor = "var(--color-wine)";
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "0 4px 12px rgba(26, 35, 50, 0.15)";
      }}
      title="Contactar por WhatsApp"
    >
      💬
    </a>
  );
}