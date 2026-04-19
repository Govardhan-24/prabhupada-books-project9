import type { Metadata } from "next";
import "../src/styles.css";

export const metadata: Metadata = {
  title: "Prabhupada Books",
  description:
    "The complete original teachings of His Divine Grace A.C. Bhaktivedanta Swami Prabhupada.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
