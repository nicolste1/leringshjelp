import { promises as fs } from "node:fs";
import path from "node:path";
import { randomUUID } from "node:crypto";
import type { Course, NewCourseInput } from "./types";

/**
 * Pluggbar lagring for Fase 0.
 *
 * Implementasjonen under er filbasert (JSON i `data/courses.json`) slik at vi
 * kan komme i gang uten å låse oss til Postgres/Supabase/Vercel Blob enda
 * (jf. åpne valg i plan §7). Senere faser bør bytte ut `JsonFileStorage` med
 * en DB-backet variant bak samme `CourseStorage`-interface.
 */
export interface CourseStorage {
  list(): Promise<Course[]>;
  get(id: string): Promise<Course | null>;
  create(input: NewCourseInput): Promise<Course>;
  update(
    id: string,
    patch: Partial<Omit<Course, "id" | "createdAt">>,
  ): Promise<Course | null>;
  remove(id: string): Promise<boolean>;
}

const DATA_DIR = path.join(process.cwd(), "data");
const COURSES_FILE = path.join(DATA_DIR, "courses.json");

async function ensureFile(): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    await fs.access(COURSES_FILE);
  } catch {
    await fs.writeFile(COURSES_FILE, "[]\n", "utf8");
  }
}

async function readAll(): Promise<Course[]> {
  await ensureFile();
  const raw = await fs.readFile(COURSES_FILE, "utf8");
  try {
    const parsed = JSON.parse(raw) as Course[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function writeAll(courses: Course[]): Promise<void> {
  await ensureFile();
  const tmp = `${COURSES_FILE}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(courses, null, 2), "utf8");
  await fs.rename(tmp, COURSES_FILE);
}

class JsonFileStorage implements CourseStorage {
  async list(): Promise<Course[]> {
    const all = await readAll();
    return [...all].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }

  async get(id: string): Promise<Course | null> {
    const all = await readAll();
    return all.find((c) => c.id === id) ?? null;
  }

  async create(input: NewCourseInput): Promise<Course> {
    const now = new Date().toISOString();
    const course: Course = {
      id: randomUUID(),
      title: input.title.trim(),
      subjectCode: input.subjectCode?.trim() || undefined,
      language: input.language ?? "no",
      status: "draft",
      createdAt: now,
      updatedAt: now,
      sourceFiles: [],
      chapters: [],
    };
    const all = await readAll();
    all.push(course);
    await writeAll(all);
    return course;
  }

  async update(
    id: string,
    patch: Partial<Omit<Course, "id" | "createdAt">>,
  ): Promise<Course | null> {
    const all = await readAll();
    const idx = all.findIndex((c) => c.id === id);
    if (idx === -1) return null;
    const updated: Course = {
      ...all[idx],
      ...patch,
      id: all[idx].id,
      createdAt: all[idx].createdAt,
      updatedAt: new Date().toISOString(),
    };
    all[idx] = updated;
    await writeAll(all);
    return updated;
  }

  async remove(id: string): Promise<boolean> {
    const all = await readAll();
    const next = all.filter((c) => c.id !== id);
    if (next.length === all.length) return false;
    await writeAll(next);
    return true;
  }
}

let _storage: CourseStorage | null = null;

export function getStorage(): CourseStorage {
  if (!_storage) {
    _storage = new JsonFileStorage();
  }
  return _storage;
}
