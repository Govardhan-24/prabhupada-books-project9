import { Heart } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="flex flex-col items-center gap-4 text-center">
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
            The complete, original, unedited teachings of His Divine Grace A.C. Bhaktivedanta Swami
            Prabhupāda — Founder-Ācārya of the International Society for Krishna Consciousness.
          </p>
          <a
            href="#"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            <Heart className="h-4 w-4" />
            Donate
          </a>
          <p className="mt-4 text-xs text-muted-foreground">
            © {new Date().getFullYear()} Prabhupāda Books. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
