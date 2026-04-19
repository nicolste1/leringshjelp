// Datamodell-skisse fra plan §5. Holdes minimal i Fase 0 og utvides per fase.

export type CourseStatus =
  | "draft"
  | "structuring"
  | "generating"
  | "ready"
  | "failed";

export type SourceFileKind = "text" | "markdown" | "pdf" | "html" | "link";

export interface SourceFile {
  id: string;
  kind: SourceFileKind;
  name: string;
  /** Relativ sti under `data/uploads/<courseId>/` eller absolutt URL for `link`. */
  path: string;
  size: number;
  uploadedAt: string;
}

export interface Chapter {
  id: string;
  nr: number;
  title: string;
  description?: string;
}

export interface Course {
  id: string;
  title: string;
  /** F.eks. "TTM4100". Valgfritt. */
  subjectCode?: string;
  language: "no" | "en";
  status: CourseStatus;
  createdAt: string;
  updatedAt: string;
  sourceFiles: SourceFile[];
  chapters: Chapter[];
}

export interface NewCourseInput {
  title: string;
  subjectCode?: string;
  language?: "no" | "en";
}
