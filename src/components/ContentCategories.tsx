"use client";

import { BookOpen, Mic, MessageCircle, Mail, FileText, Newspaper } from "lucide-react";
import { motion } from "framer-motion";

const categories = [
  { icon: BookOpen, label: "Books", count: "80+ volumes", desc: "Complete original editions" },
  { icon: Mic, label: "Lectures", count: "1,500+", desc: "Classes on scriptures" },
  {
    icon: MessageCircle,
    label: "Conversations",
    count: "900+",
    desc: "Morning walks & room talks",
  },
  { icon: Mail, label: "Letters", count: "7,000+", desc: "Personal correspondence" },
  { icon: FileText, label: "Essays & Articles", count: "100+", desc: "Published writings" },
  {
    icon: Newspaper,
    label: "Back to Godhead",
    count: "1944–1960",
    desc: "Original magazine issues",
  },
];

export function ContentCategories() {
  return (
    <section className="bg-warm-surface py-14">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="font-heading text-3xl font-bold text-foreground">
          Explore the Complete Collection
        </h2>
        <p className="mt-2 text-base text-muted-foreground">
          Browse by category to find exactly what you're looking for.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat, i) => (
            <motion.a
              key={cat.label}
              href="#"
              className="group flex items-start gap-4 rounded-xl border border-border bg-card p-5 transition-all hover:border-warm-gold hover:shadow-md"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06, duration: 0.35 }}
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-accent transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <cat.icon className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-heading text-lg font-semibold text-foreground">{cat.label}</h3>
                <p className="text-sm font-medium text-warm-gold">{cat.count}</p>
                <p className="mt-0.5 text-sm text-muted-foreground">{cat.desc}</p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
