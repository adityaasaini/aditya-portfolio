import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdminApiSession } from "@/lib/admin-guard";
import { normalizeGoogleDriveUrls, resumeInputSchema } from "@/lib/validation";
import { getMemoryStore, isDatabaseDisabled } from "@/lib/memory-store";

export async function GET() {
  const guard = await requireAdminApiSession();
  if (guard.errorResponse) return guard.errorResponse;

  if (isDatabaseDisabled()) {
    const resume = getMemoryStore().resume;
    const driveUrl = resume.driveUrl || "";
    const normalized = driveUrl ? normalizeGoogleDriveUrls(driveUrl) : null;
    return NextResponse.json({
      driveUrl,
      label: resume.label || "Download Resume",
      updatedAt: resume.updatedAt,
      normalized,
    });
  }

  try {
    const resume = await prisma.resumeSetting.findUnique({ where: { id: 1 } });
    const driveUrl = resume?.driveUrl || "";
    const normalized = driveUrl ? normalizeGoogleDriveUrls(driveUrl) : null;

    return NextResponse.json({
      driveUrl,
      label: resume?.label || "Download Resume",
      updatedAt: resume?.updatedAt || null,
      normalized,
    });
  } catch (error) {
    console.error("Failed to fetch resume settings:", error);
    return NextResponse.json({ error: "Failed to load resume settings." }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  const guard = await requireAdminApiSession();
  if (guard.errorResponse) return guard.errorResponse;

  try {
    const body = await request.json();
    const parsed = resumeInputSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid Google Drive URL." },
        { status: 400 }
      );
    }

    const { driveUrl, label } = parsed.data;
    if (isDatabaseDisabled()) {
      const store = getMemoryStore();
      store.resume = { driveUrl, label, updatedAt: new Date() };
      return NextResponse.json({
        driveUrl: store.resume.driveUrl,
        label: store.resume.label,
        updatedAt: store.resume.updatedAt,
        normalized: normalizeGoogleDriveUrls(store.resume.driveUrl),
      });
    }

    const saved = await prisma.resumeSetting.upsert({
      where: { id: 1 },
      update: { driveUrl, label },
      create: { id: 1, driveUrl, label },
    });

    return NextResponse.json({
      driveUrl: saved.driveUrl,
      label: saved.label,
      updatedAt: saved.updatedAt,
      normalized: normalizeGoogleDriveUrls(saved.driveUrl),
    });
  } catch (error) {
    console.error("Failed to update resume settings:", error);
    return NextResponse.json({ error: "Failed to save resume URL." }, { status: 500 });
  }
}
