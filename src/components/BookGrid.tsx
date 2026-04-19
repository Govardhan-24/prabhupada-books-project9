"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import bookBg from "@/assets/book-bg.jpg";
import bookSb from "@/assets/book-sb.jpg";
import bookCc from "@/assets/book-cc.jpg";
import bookKrsna from "@/assets/book-krsna.jpg";
import bookNod from "@/assets/book-nod.jpg";

const books = [
  { title: "Bhagavad-gītā As It Is", image: bookBg, year: "1972" },
  { title: "Śrīmad-Bhāgavatam", image: bookSb, year: "1972–1977" },
  { title: "Śrī Caitanya-caritāmṛta", image: bookCc, year: "1973–1975" },
  { title: "Kṛṣṇa, the Supreme Personality of Godhead", image: bookKrsna, year: "1970" },
  { title: "The Nectar of Devotion", image: bookNod, year: "1970" },
];

export function BookGrid() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-14">
      <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:grid-cols-5">
        {books.map((book, i) => (
          <motion.a
            key={book.title}
            href="#"
            className="group flex flex-col items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08, duration: 0.4 }}
          >
            <div className="overflow-hidden rounded-lg shadow-md transition-shadow duration-300 group-hover:shadow-xl">
              <img
                src={book.image.src}
                alt={book.title}
                loading="lazy"
                width={320}
                height={508}
                className="h-64 w-44 object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <p className="mt-3 text-center text-sm font-medium leading-snug text-foreground">
              {book.title}
            </p>
          </motion.a>
        ))}
      </div>

      <div className="mt-10 flex justify-end">
        <a
          href="#"
          className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-accent"
        >
          All books
          <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
}
