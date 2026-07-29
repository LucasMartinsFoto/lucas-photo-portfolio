import portfolioData from "./portfolio-data.json";
import { PortfolioData, Work, Category } from "./types";

const data: PortfolioData = portfolioData;

export function getAllWorks(): Work[] {
  return data.works;
}

export function getWorkBySlug(slug: string): Work | undefined {
  return data.works.find((work) => work.slug === slug);
}

export function getWorksByCategory(categoryId: string): Work[] {
  return data.works.filter((work) => work.category === categoryId);
}

export function getAllCategories(): Category[] {
  return data.categories;
}

export function getCategoryById(id: string): Category | undefined {
  return data.categories.find((cat) => cat.id === id);
}

export function getPhotographer() {
  return data.photographer;
}

export function getAllSlugs(): string[] {
  return data.works.map((work) => work.slug);
}

export function getWorksByIds(ids: string[]): Work[] {
  return data.works.filter((work) => ids.includes(work.slug));
}
