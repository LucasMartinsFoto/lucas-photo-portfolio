import { getWorkBySlug, getCategoryById, getAllSlugs, getPhotographer } from "@/lib/portfolio";
import { notFound } from "next/navigation";
import Image from "next/image";
import WorkPageClient from "@/components/WorkPageClient";
import type { Metadata } from "next";

interface Props {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  const slugs = getAllSlugs();
  return slugs.map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const work = getWorkBySlug(params.slug);

  if (!work) {
    return {
      title: "No encontrado",
    };
  }

  return {
    title: `${work.title} - Lucas Martins`,
    description: work.description,
    openGraph: {
      title: work.title,
      description: work.description,
      images: work.images.length > 0 ? [work.images[0].src] : [],
    },
  };
}

export default function WorkPage({ params }: Props) {
  const work = getWorkBySlug(params.slug);

  if (!work) {
    notFound();
  }

  const category = getCategoryById(work.category);
  const photographer = getPhotographer();

  return (
    <WorkPageClient
      work={work}
      category={category}
      photographer={photographer}
    />
  );
}
