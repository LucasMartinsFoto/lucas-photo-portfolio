export interface Photographer {
  name: string;
  tagline: string;
  instagram: string;
  location: string;
  whatsapp: string;
}

export interface Category {
  id: string;
  name: string;
  description: string;
}

export interface Image {
  id: number;
  src: string;
  alt: string;
}

export interface Work {
  slug: string;
  title: string;
  category: string;
  description: string;
  images: Image[];
}

export interface PortfolioData {
  photographer: Photographer;
  categories: Category[];
  works: Work[];
}
