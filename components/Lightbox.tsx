"use client";

import { useEffect } from "react";
import Image from "next/image";
import { Image as ImageType } from "@/lib/types";
import styles from "./Lightbox.module.css";

interface Props {
  images: ImageType[];
  currentIndex: number;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
}

export default function Lightbox({
  images,
  currentIndex,
  onClose,
  onNext,
  onPrev,
}: Props) {
  const currentImage = images[currentIndex];

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNext();
      if (e.key === "ArrowLeft") onPrev();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose, onNext, onPrev]);

  return (
    <div className={styles.lightbox}>
      {/* Overlay */}
      <div className={styles.overlay} onClick={onClose} />

      {/* Content */}
      <div className={styles.content}>
        {/* Close button */}
        <button
          className={styles.closeBtn}
          onClick={onClose}
          aria-label="Cerrar"
        >
          ✕
        </button>

        {/* Image */}
        <div className={styles.imageContainer}>
          <Image
            src={currentImage.src}
            alt={currentImage.alt}
            fill
            className={styles.image}
            sizes="90vw"
            priority
          />
        </div>

        {/* Navigation */}
        <button
          className={`${styles.navBtn} ${styles.prevBtn}`}
          onClick={onPrev}
          aria-label="Anterior"
        >
          ‹
        </button>

        <button
          className={`${styles.navBtn} ${styles.nextBtn}`}
          onClick={onNext}
          aria-label="Siguiente"
        >
          ›
        </button>

        {/* Counter */}
        <div className={styles.counter}>
          {currentIndex + 1} / {images.length}
        </div>
      </div>
    </div>
  );
}
