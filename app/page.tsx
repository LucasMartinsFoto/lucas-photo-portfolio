import Hero from "@/components/Hero";
import CategorySection from "@/components/CategorySection";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { getPhotographer, getAllCategories, getWorksByCategory } from "@/lib/portfolio";

export default function Home() {
  const photographer = getPhotographer();
  const categories = getAllCategories();

  return (
    <main>
      {/* Floating WhatsApp Button */}
      <FloatingWhatsApp photographer={photographer} />

      {/* Hero Section */}
      <Hero photographer={photographer} />

      {/* Categories */}
      {categories.map((category) => {
        const works = getWorksByCategory(category.id);
        return (
          <CategorySection
            key={category.id}
            category={category}
            works={works}
          />
        );
      })}

      {/* Footer */}
      <Footer photographer={photographer} />
    </main>
  );
}