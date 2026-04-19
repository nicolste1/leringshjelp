import Link from "next/link";
import { getStorage } from "@/lib/storage";

export const dynamic = "force-dynamic";

const STATUS_LABEL: Record<string, string> = {
  draft: "Utkast",
  structuring: "Strukturerer",
  generating: "Genererer",
  ready: "Klar",
  failed: "Feilet",
};

export default async function DashboardPage() {
  const courses = await getStorage().list();

  return (
    <div className="max-w-5xl mx-auto px-6">
      <section className="pt-24 pb-12">
        <div className="eyebrow mb-5 inline-block border border-[var(--color-rust)] rounded-sm px-3 py-1.5">
          Dashboard
        </div>
        <h1 className="text-5xl md:text-7xl font-medium tracking-tight leading-none mb-8">
          Pensum inn,
          <br />
          kurs ut.
        </h1>
        <p className="text-xl italic text-[var(--color-ink-soft)] max-w-xl leading-relaxed">
          Last opp pensum, la AI-pipelinen strukturere det, og eksporter et
          statisk kursnettsted i samme stil som KTN.
        </p>
        <div className="mt-10">
          <Link
            href="/courses/new"
            className="inline-block bg-[var(--color-rust)] text-[var(--color-paper)] px-6 py-3 rounded-sm font-sans text-sm tracking-wide hover:bg-[var(--color-rust-dark)] transition-colors"
          >
            Nytt kurs →
          </Link>
        </div>
      </section>

      <section className="pt-8 pb-20">
        <h2 className="eyebrow mb-8 pb-4 border-b border-[var(--color-line)]">
          Dine kurs ({courses.length})
        </h2>

        {courses.length === 0 ? (
          <p className="font-sans text-[var(--color-ink-faded)] italic py-8">
            Ingen kurs enda. Opprett ditt første kurs for å komme i gang.
          </p>
        ) : (
          <ul className="flex flex-col">
            {courses.map((c) => (
              <li
                key={c.id}
                className="border-b border-[var(--color-line-soft)] first:border-t"
              >
                <Link
                  href={`/courses/${c.id}`}
                  className="grid grid-cols-[80px_1fr_auto] items-baseline gap-6 py-6 hover:bg-[var(--color-paper-dark)] transition-colors px-2 -mx-2 rounded-sm"
                >
                  <span className="font-mono text-sm text-[var(--color-rust)]">
                    {c.subjectCode || "—"}
                  </span>
                  <span className="min-w-0">
                    <span className="block font-serif text-2xl font-medium leading-tight text-[var(--color-ink)]">
                      {c.title}
                    </span>
                    <span className="block text-sm font-sans text-[var(--color-ink-faded)] mt-1">
                      {c.chapters.length} kapitler ·{" "}
                      {c.sourceFiles.length} kildefil(er) ·{" "}
                      {STATUS_LABEL[c.status] ?? c.status}
                    </span>
                  </span>
                  <span className="font-mono text-base text-[var(--color-ink-ghost)]">
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
