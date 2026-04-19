import { NextResponse } from "next/server";
import { getStorage } from "@/lib/storage";
import type { NewCourseInput } from "@/lib/types";

export const dynamic = "force-dynamic";

export async function GET() {
  const courses = await getStorage().list();
  return NextResponse.json({ courses });
}

export async function POST(req: Request) {
  let body: Partial<NewCourseInput>;
  try {
    body = (await req.json()) as Partial<NewCourseInput>;
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON body" },
      { status: 400 },
    );
  }

  const title = body.title?.trim();
  if (!title) {
    return NextResponse.json(
      { error: "`title` is required" },
      { status: 400 },
    );
  }

  const course = await getStorage().create({
    title,
    subjectCode: body.subjectCode?.trim() || undefined,
    language: body.language === "en" ? "en" : "no",
  });

  return NextResponse.json({ course }, { status: 201 });
}
