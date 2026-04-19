import Link from "next/link";

export default function NotFound() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-32 text-center">
      <div className="eyebrow mb-4">404</div>
      <h1 className="text-4xl font-medium tracking-tight mb-3">
        Fant ikke siden
      </h1>
      <p className="font-sans text-[var(--color-ink-faded)] mb-8">
        Denne ruten finnes ikke (enda).
      </p>
      <Link
        href="/"
        className="font-sans text-sm text-[var(--color-rust)] hover:text-[var(--color-rust-dark)] underline underline-offset-4"
      >
        Tilbake til dashboard
      </Link>
    </div>
  );
}
