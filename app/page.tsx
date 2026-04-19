import { SiteHeader } from "@/components/SiteHeader";
import { BookGrid } from "@/components/BookGrid";
import { ContentCategories } from "@/components/ContentCategories";
import { SiteFooter } from "@/components/SiteFooter";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background">
      <SiteHeader />
      <BookGrid />
      <ContentCategories />
      <SiteFooter />
    </main>
  );
}
