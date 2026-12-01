import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { setAdminSessionCookie } from "@/lib/auth";
import { loginInputSchema } from "@/lib/validation";
import { getMemoryStore, isDatabaseDisabled } from "@/lib/memory-store";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = loginInputSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid credentials payload." },
        { status: 400 }
      );
    }

    const { username, password } = parsed.data;

    if (isDatabaseDisabled()) {
      const store = getMemoryStore();
      if (username !== store.adminUsername || password !== store.adminPassword) {
        return NextResponse.json(
          { error: "Invalid username or password." },
          { status: 401 }
        );
      }

      await setAdminSessionCookie({
        userId: 1,
        username: store.adminUsername,
        role: "ADMIN",
      });

      return NextResponse.json({
        authenticated: true,
        user: { username: store.adminUsername, role: "ADMIN" },
      });
    }

    const user = await prisma.adminUser.findUnique({ where: { username } });

    if (!user || user.role !== "ADMIN") {
      return NextResponse.json(
        { error: "Invalid username or password." },
        { status: 401 }
      );
    }

    const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
    if (!isPasswordValid) {
      return NextResponse.json(
        { error: "Invalid username or password." },
        { status: 401 }
      );
    }

    await setAdminSessionCookie({
      userId: user.id,
      username: user.username,
      role: user.role,
    });

    return NextResponse.json({
      authenticated: true,
      user: { username: user.username, role: user.role },
    });
  } catch (error) {
    console.error("Admin login error:", error);
    return NextResponse.json(
      { error: "Unable to complete login. Ensure PostgreSQL is connected and seeded." },
      { status: 500 }
    );
  }
}
