"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Work, Category, Photographer } from "@/lib/types";
import Lightbox from "./Lightbox";
import styles from "./WorkPageClient.module.css";

interface Props {
  work: Work;
  category?: Category;
  photographer: Photographer;
}

export default function WorkPageClient({ work, category, photographer }: Props) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const whatsappLink = `https://wa.me/${photographer.whatsapp.replace(/[^\d]/g, "")}?text=Hola%20Lucas,%20me%20interesa%20tus%20servicios%20de%20fotografía.`;
  const instagramLink = `https://instagram.com/${photographer.instagram.replace("@", "")}`;

  return (
    <div className={styles.container}>
      {/* Header */}
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <Link href="/" className={styles.logo}>
            {photographer.name}
          </Link>
          <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className={styles.whatsappBtn}>
            💬 Contactar
          </a>
        </div>
      </header>

      <main className={styles.main}>
        {/* Breadcrumb */}
        <div className={styles.breadcrumb}>
          <Link href="/">Inicio</Link>
          {category && (
            <>
              <span> / </span>
              <span>{category.name}</span>
            </>
          )}
          <span> / </span>
          <span className={styles.current}>{work.title}</span>
        </div>

        {/* Title and description */}
        <section className={styles.intro}>
          <h1>{work.title}</h1>
          <p>{work.description}</p>
        </section>

        {/* Image Grid */}
        <section className={styles.gallery}>
          <div className={styles.grid}>
            {work.images.map((image, index) => (
              <div
                key={image.id}
                className={styles.imageWrapper}
                onClick={() => openLightbox(index)}
                role="button"
                tabIndex={0}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className={styles.image}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  priority={index < 3}
                />
              </div>
            ))}
          </div>
        </section>

        {/* Lightbox */}
        {lightboxOpen && (
          <Lightbox
            images={work.images}
            currentIndex={lightboxIndex}
            onClose={() => setLightboxOpen(false)}
            onNext={() =>
              setLightboxIndex((prev) => (prev + 1) % work.images.length)
            }
            onPrev={() =>
              setLightboxIndex((prev) =>
                prev === 0 ? work.images.length - 1 : prev - 1
              )
            }
          />
        )}

        {/* CTA Section */}
        <section className={styles.cta}>
          <div className={styles.ctaContent}>
            <h2>¿Te gustaría trabajar conmigo?</h2>
            <p>Contáctame para consultar disponibilidad y presupuesto</p>
            <div className={styles.ctaButtons}>
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className={styles.btnPrimary}>
                💬 Escribir por WhatsApp
              </a>
              <a href={instagramLink} target="_blank" rel="noopener noreferrer" className={styles.btnSecondary}>
                📷 Ver más en Instagram
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className={styles.footer}>
        <p>© 2024 {photographer.name} • {photographer.location}</p>
        <div className={styles.footerLinks}>
          <a href={instagramLink} target="_blank" rel="noopener noreferrer">
            Instagram
          </a>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.floatingWhatsapp}
        title="Contactar por WhatsApp"
      >
        💬
      </a>
    </div>
  );
}
