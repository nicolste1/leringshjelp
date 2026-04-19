import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Læringsplattform",
  description:
    "Generer statiske kursnettsteder fra pensum med en AI-drevet pipeline.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="no">
      <body className="min-h-screen flex flex-col">
        <header className="border-b border-[var(--color-line)]">
          <div className="max-w-5xl mx-auto px-6 py-5 flex items-baseline justify-between">
            <Link
              href="/"
              className="font-mono text-sm tracking-[0.2em] uppercase text-[var(--color-rust)]"
            >
              Læringsplattform
            </Link>
            <nav className="flex gap-6 text-sm font-sans text-[var(--color-ink-faded)]">
              <Link href="/" className="hover:text-[var(--color-rust)]">
                Kurs
              </Link>
              <Link
                href="/courses/new"
                className="hover:text-[var(--color-rust)]"
              >
                Nytt kurs
              </Link>
            </nav>
          </div>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="border-t border-[var(--color-line)] mt-16">
          <div className="max-w-5xl mx-auto px-6 py-8 text-xs font-sans text-[var(--color-ink-ghost)] flex justify-between">
            <span>Fase 0 — skjelett</span>
            <span>Inspirert av KTN</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
