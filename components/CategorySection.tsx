"use client";

import Link from "next/link";
import Image from "next/image";
import { Category, Work } from "@/lib/types";
import styles from "./CategorySection.module.css";

interface Props {
  category: Category;
  works: Work[];
}

export default function CategorySection({ category, works }: Props) {
  if (works.length === 0) return null;

  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <div>
          <h2 className={styles.title}>{category.name}</h2>
          <p className={styles.description}>{category.description}</p>
        </div>
      </div>

      <div className={styles.grid}>
        {works.map((work) => (
          <Link key={work.slug} href={`/${work.slug}`} className={styles.card}>
            <div className={styles.imageWrapper}>
              {work.images.length > 0 ? (
                <Image
                  src={work.images[0].src}
                  alt={work.title}
                  fill
                  className={styles.image}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              ) : (
                <div className={styles.placeholder} />
              )}
              <div className={styles.overlay} />
            </div>

            <div className={styles.content}>
              <h3 className={styles.cardTitle}>{work.title}</h3>
              <p className={styles.cardDescription}>{work.description}</p>
              <span className={styles.arrow}>→</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
