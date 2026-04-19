import Link from "next/link";
import { Search, Settings, User } from "lucide-react";
import logoMedallion from "@/assets/Srila-Prabhupada-pic.jpg";

export function SiteHeader() {
  return (
    <header className="w-full">
      {/* Top bar */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <Link href="/" className="flex items-center gap-3">
          <img
            src={logoMedallion.src}
            alt="Logo"
            width={48}
            height={48}
            className="h-12 w-12"
          />
          <span className="font-heading text-2xl font-bold tracking-tight text-foreground">
            Prabhupāda Books
          </span>
        </Link>

        <div className="flex items-center gap-4">
          <button className="flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground">
            <Settings className="h-4 w-4" />
            Settings
          </button>
          <span className="text-sm text-muted-foreground">English</span>
          <button className="flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90">
            <User className="h-4 w-4" />
            Sign in
          </button>
        </div>
      </div>

      {/* Hero section */}
      <div className="mx-auto max-w-7xl px-6 pb-8">
        <div className="flex items-start justify-between gap-12">
          <div className="max-w-2xl pt-4">
            <h1 className="font-heading text-5xl font-bold leading-tight text-foreground">
              The Original Teachings of His Divine Grace.
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              A comprehensive resource to study the complete, original, unedited teachings of His
              Divine Grace A.C. Bhaktivedanta Swami Prabhupāda — books, lectures, conversations,
              letters, and more.
            </p>

            {/* Search bar */}
            <div className="relative mt-8 max-w-md">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search..."
                className="w-full rounded-xl border border-border bg-card py-3 pl-12 pr-4 text-base text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
          </div>

          <img
            src={logoMedallion.src}
            alt="Spiritual medallion"
            width={240}
            height={240}
            className="hidden h-60 w-60 opacity-80 lg:block"
          />
        </div>
      </div>

      {/* Navigation bar */}
      <nav className="bg-nav-bg">
        <div className="mx-auto flex max-w-7xl items-center gap-1 px-6 py-0">
          {[
            { label: "Library", to: "/" },
            { label: "Search", to: "/" },
            { label: "Lectures", to: "/" },
            { label: "Conversations", to: "/" },
            { label: "Letters", to: "/" },
            { label: "Support Us", to: "/" },
            { label: "Contact", to: "/" },
          ].map((item) => (
            <Link
              key={item.label}
              href={item.to}
              className="px-4 py-3 text-sm font-medium text-nav-text/80 transition-colors hover:text-nav-text"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
