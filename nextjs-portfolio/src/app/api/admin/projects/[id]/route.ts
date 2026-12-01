import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdminApiSession } from "@/lib/admin-guard";
import { projectInputSchema } from "@/lib/validation";
import { getMemoryStore, isDatabaseDisabled } from "@/lib/memory-store";

const partialProjectSchema = projectInputSchema.partial();

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const guard = await requireAdminApiSession();
  if (guard.errorResponse) return guard.errorResponse;

  const { id } = await context.params;
  const projectId = Number(id);
  if (!Number.isInteger(projectId) || projectId <= 0) {
    return NextResponse.json({ error: "Invalid project ID." }, { status: 400 });
  }

  try {
    const body = await request.json();
    const parsed = partialProjectSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid project update payload." },
        { status: 400 }
      );
    }

    const data = parsed.data;
    if (isDatabaseDisabled()) {
      const store = getMemoryStore();
      const target = store.projects.find((p) => p.id === projectId);
      if (!target) {
        return NextResponse.json({ error: "Project not found." }, { status: 404 });
      }
      if (data.title !== undefined) target.title = data.title;
      if (data.description !== undefined) target.description = data.description;
      if (data.imageUrl !== undefined) target.imageUrl = data.imageUrl || null;
      if (data.technologies !== undefined) target.technologies = [...data.technologies];
      if (data.githubUrl !== undefined) target.githubUrl = data.githubUrl || null;
      if (data.liveDemoUrl !== undefined) target.liveDemoUrl = data.liveDemoUrl || null;
      if (data.featured !== undefined) target.featured = data.featured;
      if (data.published !== undefined) target.published = data.published;
      if (data.sortOrder !== undefined) target.sortOrder = data.sortOrder;
      target.updatedAt = new Date();
      return NextResponse.json({ project: target });
    }

    const existing = await prisma.project.findUnique({ where: { id: projectId } });
    if (!existing) {
      return NextResponse.json({ error: "Project not found." }, { status: 404 });
    }

    const updated = await prisma.project.update({
      where: { id: projectId },
      data: {
        ...(data.title !== undefined ? { title: data.title } : {}),
        ...(data.description !== undefined ? { description: data.description } : {}),
        ...(data.imageUrl !== undefined ? { imageUrl: data.imageUrl || null } : {}),
        ...(data.technologies !== undefined ? { technologies: data.technologies } : {}),
        ...(data.githubUrl !== undefined ? { githubUrl: data.githubUrl || null } : {}),
        ...(data.liveDemoUrl !== undefined ? { liveDemoUrl: data.liveDemoUrl || null } : {}),
        ...(data.featured !== undefined ? { featured: data.featured } : {}),
        ...(data.published !== undefined ? { published: data.published } : {}),
        ...(data.sortOrder !== undefined ? { sortOrder: data.sortOrder } : {}),
      },
    });

    return NextResponse.json({ project: updated });
  } catch (error) {
    console.error("Failed to update project:", error);
    return NextResponse.json({ error: "Failed to update project." }, { status: 500 });
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const guard = await requireAdminApiSession();
  if (guard.errorResponse) return guard.errorResponse;

  const { id } = await context.params;
  const projectId = Number(id);
  if (!Number.isInteger(projectId) || projectId <= 0) {
    return NextResponse.json({ error: "Invalid project ID." }, { status: 400 });
  }

  try {
    if (isDatabaseDisabled()) {
      const store = getMemoryStore();
      const idx = store.projects.findIndex((p) => p.id === projectId);
      if (idx === -1) {
        return NextResponse.json({ error: "Project not found." }, { status: 404 });
      }
      store.projects.splice(idx, 1);
      return NextResponse.json({ deleted: true, id: projectId });
    }

    const existing = await prisma.project.findUnique({ where: { id: projectId } });
    if (!existing) {
      return NextResponse.json({ error: "Project not found." }, { status: 404 });
    }

    await prisma.project.delete({ where: { id: projectId } });
    return NextResponse.json({ deleted: true, id: projectId });
  } catch (error) {
    console.error("Failed to delete project:", error);
    return NextResponse.json({ error: "Failed to delete project." }, { status: 500 });
  }
}
