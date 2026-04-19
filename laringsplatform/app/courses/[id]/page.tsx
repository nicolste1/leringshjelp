import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { getStorage } from "@/lib/storage";

export const dynamic = "force-dynamic";

const STATUS_LABEL: Record<string, string> = {
  draft: "Utkast",
  structuring: "Strukturerer",
  generating: "Genererer",
  ready: "Klar",
  failed: "Feilet",
};

async function deleteCourse(formData: FormData) {
  "use server";
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  await getStorage().remove(id);
  redirect("/");
}

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const course = await getStorage().get(id);
  if (!course) notFound();

  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <Link
        href="/"
        className="font-sans text-sm text-[var(--color-ink-faded)] hover:text-[var(--color-rust)]"
      >
        ← Alle kurs
      </Link>

      <div className="mt-8 mb-12">
        {course.subjectCode && (
          <div className="eyebrow mb-4">{course.subjectCode}</div>
        )}
        <h1 className="text-5xl font-medium tracking-tight leading-tight mb-4">
          {course.title}
        </h1>
        <div className="font-sans text-sm text-[var(--color-ink-faded)] flex gap-4">
          <span>Status: {STATUS_LABEL[course.status] ?? course.status}</span>
          <span>·</span>
          <span>Språk: {course.language === "no" ? "Norsk" : "English"}</span>
          <span>·</span>
          <span>
            Opprettet {new Date(course.createdAt).toLocaleDateString("no-NO")}
          </span>
        </div>
      </div>

      <section className="mb-12">
        <h2 className="eyebrow mb-4 pb-3 border-b border-[var(--color-line)]">
          Pensum (kildefiler)
        </h2>
        {course.sourceFiles.length === 0 ? (
          <p className="font-sans text-[var(--color-ink-faded)] italic">
            Ingen kildefiler enda. Opplasting kommer i Fase 2.
          </p>
        ) : (
          <ul className="font-sans text-sm">
            {course.sourceFiles.map((f) => (
              <li
                key={f.id}
                className="py-2 border-b border-[var(--color-line-soft)]"
              >
                <span className="font-mono text-xs uppercase text-[var(--color-rust)] mr-3">
                  {f.kind}
                </span>
                {f.name}
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="mb-12">
        <h2 className="eyebrow mb-4 pb-3 border-b border-[var(--color-line)]">
          Kapitler ({course.chapters.length})
        </h2>
        {course.chapters.length === 0 ? (
          <p className="font-sans text-[var(--color-ink-faded)] italic">
            Ingen kapitler enda. AI-strukturering kommer i Fase 2; manuell
            redigering kommer i Fase 1.
          </p>
        ) : (
          <ul>
            {course.chapters.map((c) => (
              <li
                key={c.id}
                className="py-3 border-b border-[var(--color-line-soft)] grid grid-cols-[40px_1fr] gap-4 items-baseline"
              >
                <span className="font-mono text-sm text-[var(--color-rust)]">
                  {String(c.nr).padStart(2, "0")}
                </span>
                <span>
                  <span className="block font-serif text-lg">{c.title}</span>
                  {c.description && (
                    <span className="block text-sm font-sans italic text-[var(--color-ink-faded)] mt-1">
                      {c.description}
                    </span>
                  )}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="border-t border-[var(--color-line)] pt-8">
        <h2 className="eyebrow mb-4">Faresone</h2>
        <form action={deleteCourse}>
          <input type="hidden" name="id" value={course.id} />
          <button
            type="submit"
            className="font-sans text-sm text-[var(--color-rust)] hover:text-[var(--color-rust-dark)] underline underline-offset-4"
          >
            Slett dette kurset
          </button>
        </form>
      </section>
    </div>
  );
}
