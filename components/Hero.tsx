"use client";

import Image from "next/image";
import styles from "./Hero.module.css";
import { Photographer } from "@/lib/types";

interface Props {
  photographer: Photographer;
}

export default function Hero({ photographer }: Props) {
  const whatsappLink = `https://wa.me/${photographer.whatsapp.replace(/[^\d]/g, "")}?text=Hola%20Lucas,%20me%20interesa%20tus%20servicios%20de%20fotografía.`;

  return (
    <section className={styles.hero}>
      {/* Background image placeholder */}
      <div className={styles.background}>
        <div className={styles.overlay} />
        <Image
          src="/portfolio/bodas/boda-1.jpg"
          alt="Hero background"
          fill
          className={styles.backgroundImage}
          priority
          sizes="100vw"
        />
      </div>

      {/* Content */}
      <div className={styles.content}>
        <h1 className={styles.title}>{photographer.name}</h1>
        <p className={styles.tagline}>{photographer.tagline}</p>
        <p className={styles.location}>{photographer.location}</p>

        <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className={styles.cta}>
          Comenzar Proyecto
        </a>
      </div>
    </section>
  );
}
