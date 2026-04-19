import { redirect } from "next/navigation";
import Link from "next/link";
import { getStorage } from "@/lib/storage";

async function createCourse(formData: FormData) {
  "use server";

  const title = String(formData.get("title") ?? "").trim();
  const subjectCode = String(formData.get("subjectCode") ?? "").trim();
  const language =
    String(formData.get("language") ?? "no") === "en" ? "en" : "no";

  if (!title) {
    redirect("/courses/new?error=missing-title");
  }

  const course = await getStorage().create({
    title,
    subjectCode: subjectCode || undefined,
    language,
  });

  redirect(`/courses/${course.id}`);
}

export default async function NewCoursePage({
  searchParams,
}: {
  searchParams?: Promise<{ error?: string }>;
}) {
  const sp = (await searchParams) ?? {};
  const error = sp.error;

  return (
    <div className="max-w-2xl mx-auto px-6 py-20">
      <div className="eyebrow mb-4">Nytt kurs</div>
      <h1 className="text-4xl font-medium tracking-tight mb-3">
        Opprett et kurs
      </h1>
      <p className="font-sans text-[var(--color-ink-faded)] mb-10 leading-relaxed">
        Start med tittel og fagkode. Pensum og AI-pipeline kommer i senere
        faser — i Fase 0 lagrer vi bare metadata.
      </p>

      {error === "missing-title" && (
        <div className="mb-6 border border-[var(--color-rust)] bg-[var(--color-paper-dark)] text-[var(--color-rust-dark)] font-sans text-sm px-4 py-3 rounded-sm">
          Tittel er påkrevd.
        </div>
      )}

      <form action={createCourse} className="flex flex-col gap-6">
        <label className="flex flex-col gap-2">
          <span className="font-sans text-xs uppercase tracking-[0.15em] text-[var(--color-ink-faded)]">
            Tittel
          </span>
          <input
            name="title"
            required
            placeholder="Kommunikasjon — tjenester og nett"
            className="font-serif text-lg px-4 py-3 bg-[var(--color-paper)] border border-[var(--color-line)] rounded-sm focus:outline-none focus:border-[var(--color-rust)]"
          />
        </label>

        <label className="flex flex-col gap-2">
          <span className="font-sans text-xs uppercase tracking-[0.15em] text-[var(--color-ink-faded)]">
            Fagkode (valgfritt)
          </span>
          <input
            name="subjectCode"
            placeholder="TTM4100"
            className="font-mono text-base px-4 py-3 bg-[var(--color-paper)] border border-[var(--color-line)] rounded-sm focus:outline-none focus:border-[var(--color-rust)]"
          />
        </label>

        <label className="flex flex-col gap-2">
          <span className="font-sans text-xs uppercase tracking-[0.15em] text-[var(--color-ink-faded)]">
            Språk
          </span>
          <select
            name="language"
            defaultValue="no"
            className="font-sans text-base px-4 py-3 bg-[var(--color-paper)] border border-[var(--color-line)] rounded-sm focus:outline-none focus:border-[var(--color-rust)]"
          >
            <option value="no">Norsk</option>
            <option value="en">English</option>
          </select>
        </label>

        <div className="flex items-center gap-4 mt-4">
          <button
            type="submit"
            className="bg-[var(--color-rust)] text-[var(--color-paper)] px-6 py-3 rounded-sm font-sans text-sm tracking-wide hover:bg-[var(--color-rust-dark)] transition-colors"
          >
            Opprett kurs
          </button>
          <Link
            href="/"
            className="font-sans text-sm text-[var(--color-ink-faded)] hover:text-[var(--color-rust)]"
          >
            Avbryt
          </Link>
        </div>
      </form>
    </div>
  );
}
