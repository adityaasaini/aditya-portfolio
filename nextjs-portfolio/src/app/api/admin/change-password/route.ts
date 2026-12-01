import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { requireAdminApiSession } from "@/lib/admin-guard";
import { changePasswordSchema } from "@/lib/validation";
import { getMemoryStore, isDatabaseDisabled } from "@/lib/memory-store";

export async function POST(request: Request) {
  const guard = await requireAdminApiSession();
  if (guard.errorResponse) return guard.errorResponse;

  try {
    const body = await request.json();
    const parsed = changePasswordSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid password input." },
        { status: 400 }
      );
    }

    if (isDatabaseDisabled()) {
      const store = getMemoryStore();
      if (parsed.data.currentPassword !== store.adminPassword) {
        return NextResponse.json(
          { error: "Current password is incorrect." },
          { status: 400 }
        );
      }
      store.adminPassword = parsed.data.newPassword;
      return NextResponse.json({ message: "Password updated successfully!" });
    }

    const user = await prisma.adminUser.findUnique({
      where: { id: guard.session.userId },
    });
    if (!user) {
      return NextResponse.json({ error: "Admin user not found." }, { status: 404 });
    }

    const matches = await bcrypt.compare(parsed.data.currentPassword, user.passwordHash);
    if (!matches) {
      return NextResponse.json(
        { error: "Current password is incorrect." },
        { status: 400 }
      );
    }

    const newHash = await bcrypt.hash(parsed.data.newPassword, 12);
    await prisma.adminUser.update({
      where: { id: user.id },
      data: { passwordHash: newHash },
    });

    return NextResponse.json({ message: "Password updated successfully!" });
  } catch (error) {
    console.error("Change password error:", error);
    return NextResponse.json({ error: "Failed to update password." }, { status: 500 });
  }
}
