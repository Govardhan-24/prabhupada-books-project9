import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { BookGrid } from "@/components/BookGrid";
import { ContentCategories } from "@/components/ContentCategories";
import { SiteFooter } from "@/components/SiteFooter";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <BookGrid />
      <ContentCategories />
      <SiteFooter />
    </div>
  );
}
