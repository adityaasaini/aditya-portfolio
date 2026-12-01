import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { isDatabaseDisabled } from "@/lib/memory-store";

export async function GET() {
  const dbDisabled = isDatabaseDisabled();
  let databaseConnected = false;

  if (!dbDisabled) {
    try {
      await prisma.$queryRaw`SELECT 1`;
      databaseConnected = true;
    } catch {
      databaseConnected = false;
    }
  }

  return NextResponse.json({
    status: "System Secure & Running!",
    stack: dbDisabled
      ? "Next.js App Router + In-Memory Store (No DB)"
      : "Next.js App Router + Prisma + PostgreSQL",
    mode: dbDisabled ? "in-memory" : "database",
    databaseConnected,
    timestamp: new Date().toISOString(),
  });
}
