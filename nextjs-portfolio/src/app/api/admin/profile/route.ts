import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdminApiSession } from "@/lib/admin-guard";
import { DEFAULT_PROFILE } from "@/lib/portfolio-data";
import { profileInputSchema } from "@/lib/validation";
import { getMemoryStore, isDatabaseDisabled } from "@/lib/memory-store";

export async function GET() {
  const guard = await requireAdminApiSession();
  if (guard.errorResponse) return guard.errorResponse;

  if (isDatabaseDisabled()) {
    return NextResponse.json({ profile: { ...getMemoryStore().profile } });
  }

  try {
    const profile = await prisma.profileSetting.findUnique({ where: { id: 1 } });
    return NextResponse.json({ profile: profile ?? DEFAULT_PROFILE });
  } catch (error) {
    console.error("Failed to fetch profile:", error);
    return NextResponse.json({ error: "Failed to load profile." }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  const guard = await requireAdminApiSession();
  if (guard.errorResponse) return guard.errorResponse;

  try {
    const body = await request.json();
    const parsed = profileInputSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid profile fields." },
        { status: 400 }
      );
    }

    const data = parsed.data;
    if (isDatabaseDisabled()) {
      const store = getMemoryStore();
      store.profile = { ...data };
      return NextResponse.json({ profile: { ...store.profile } });
    }

    const saved = await prisma.profileSetting.upsert({
      where: { id: 1 },
      update: data,
      create: { id: 1, ...data },
    });

    return NextResponse.json({ profile: saved });
  } catch (error) {
    console.error("Failed to save profile:", error);
    return NextResponse.json({ error: "Failed to update profile." }, { status: 500 });
  }
}
