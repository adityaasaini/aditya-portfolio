import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdminApiSession } from "@/lib/admin-guard";
import { z } from "zod";
import { getMemoryStore, isDatabaseDisabled } from "@/lib/memory-store";

const patchMessageSchema = z.object({
  isRead: z.boolean(),
});

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const guard = await requireAdminApiSession();
  if (guard.errorResponse) return guard.errorResponse;

  const { id } = await context.params;
  const msgId = Number(id);
  if (!Number.isInteger(msgId) || msgId <= 0) {
    return NextResponse.json({ error: "Invalid message ID." }, { status: 400 });
  }

  try {
    const body = await request.json();
    const parsed = patchMessageSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "isRead boolean is required." }, { status: 400 });
    }

    if (isDatabaseDisabled()) {
      const store = getMemoryStore();
      const target = store.messages.find((m) => m.id === msgId);
      if (!target) {
        return NextResponse.json({ error: "Message not found or update failed." }, { status: 404 });
      }
      target.isRead = parsed.data.isRead;
      return NextResponse.json({ message: target });
    }

    const updated = await prisma.contactMessage.update({
      where: { id: msgId },
      data: { isRead: parsed.data.isRead },
    });
    return NextResponse.json({ message: updated });
  } catch (error) {
    console.error("Failed to update message:", error);
    return NextResponse.json({ error: "Message not found or update failed." }, { status: 404 });
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const guard = await requireAdminApiSession();
  if (guard.errorResponse) return guard.errorResponse;

  const { id } = await context.params;
  const msgId = Number(id);
  if (!Number.isInteger(msgId) || msgId <= 0) {
    return NextResponse.json({ error: "Invalid message ID." }, { status: 400 });
  }

  try {
    if (isDatabaseDisabled()) {
      const store = getMemoryStore();
      const idx = store.messages.findIndex((m) => m.id === msgId);
      if (idx === -1) {
        return NextResponse.json({ error: "Message not found or delete failed." }, { status: 404 });
      }
      store.messages.splice(idx, 1);
      return NextResponse.json({ deleted: true, id: msgId });
    }

    await prisma.contactMessage.delete({ where: { id: msgId } });
    return NextResponse.json({ deleted: true, id: msgId });
  } catch (error) {
    console.error("Failed to delete message:", error);
    return NextResponse.json({ error: "Message not found or delete failed." }, { status: 404 });
  }
}
