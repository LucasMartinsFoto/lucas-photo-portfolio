"use client";

import { Photographer } from "@/lib/types";
import styles from "./Footer.module.css";

interface Props {
  photographer: Photographer;
}

export default function Footer({ photographer }: Props) {
  const instagramLink = `https://instagram.com/${photographer.instagram.replace("@", "")}`;
  const whatsappLink = `https://wa.me/${photographer.whatsapp.replace(/[^\d]/g, "")}?text=Hola%20Lucas,%20me%20interesa%20tus%20servicios%20de%20fotografía.`;

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.info}>
            <h3>{photographer.name}</h3>
            <p>{photographer.location}</p>
          </div>

          <div className={styles.links}>
            <a
              href={instagramLink}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.link}
            >
              📷 Instagram
            </a>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.link}
            >
              💬 WhatsApp
            </a>
          </div>
        </div>

        <div className={styles.divider} />

        <div className={styles.bottom}>
          <p>
            © {new Date().getFullYear()} {photographer.name} • Editorial & Cinematographic Photography
          </p>
        </div>
      </div>
    </footer>
  );
}
