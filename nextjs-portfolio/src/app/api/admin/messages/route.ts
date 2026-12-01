import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdminApiSession } from "@/lib/admin-guard";
import { getMemoryStore, isDatabaseDisabled } from "@/lib/memory-store";

export async function GET() {
  const guard = await requireAdminApiSession();
  if (guard.errorResponse) return guard.errorResponse;

  if (isDatabaseDisabled()) {
    const messages = [...getMemoryStore().messages].sort((a, b) => {
      if (a.isRead !== b.isRead) return a.isRead ? 1 : -1;
      return b.createdAt.getTime() - a.createdAt.getTime();
    });
    return NextResponse.json({ messages });
  }

  try {
    const messages = await prisma.contactMessage.findMany({
      orderBy: [{ isRead: "asc" }, { createdAt: "desc" }],
    });
    return NextResponse.json({ messages });
  } catch (error) {
    console.error("Failed to fetch contact messages:", error);
    return NextResponse.json({ error: "Failed to load messages." }, { status: 500 });
  }
}
