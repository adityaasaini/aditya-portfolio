import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdminApiSession } from "@/lib/admin-guard";
import { projectInputSchema } from "@/lib/validation";
import { getMemoryStore, isDatabaseDisabled } from "@/lib/memory-store";

export async function GET() {
  const guard = await requireAdminApiSession();
  if (guard.errorResponse) return guard.errorResponse;

  if (isDatabaseDisabled()) {
    const projects = [...getMemoryStore().projects].sort((a, b) => {
      if (a.featured !== b.featured) return a.featured ? -1 : 1;
      if (a.sortOrder !== b.sortOrder) return a.sortOrder - b.sortOrder;
      return b.createdAt.getTime() - a.createdAt.getTime();
    });
    return NextResponse.json({ projects });
  }

  try {
    const projects = await prisma.project.findMany({
      orderBy: [{ featured: "desc" }, { sortOrder: "asc" }, { createdAt: "desc" }],
    });
    return NextResponse.json({ projects });
  } catch (error) {
    console.error("Failed to fetch admin projects:", error);
    return NextResponse.json({ error: "Failed to load projects." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const guard = await requireAdminApiSession();
  if (guard.errorResponse) return guard.errorResponse;

  try {
    const body = await request.json();
    const parsed = projectInputSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid project data.", issues: parsed.error.issues },
        { status: 400 }
      );
    }

    const data = parsed.data;
    if (isDatabaseDisabled()) {
      const store = getMemoryStore();
      const now = new Date();
      const project = {
        id: store.nextProjectId++,
        title: data.title,
        description: data.description,
        imageUrl: data.imageUrl || null,
        technologies: [...data.technologies],
        githubUrl: data.githubUrl || null,
        liveDemoUrl: data.liveDemoUrl || null,
        featured: data.featured,
        published: data.published,
        sortOrder: data.sortOrder,
        createdAt: now,
        updatedAt: now,
      };
      store.projects.push(project);
      return NextResponse.json({ project }, { status: 201 });
    }

    const project = await prisma.project.create({
      data: {
        title: data.title,
        description: data.description,
        imageUrl: data.imageUrl || null,
        technologies: data.technologies,
        githubUrl: data.githubUrl || null,
        liveDemoUrl: data.liveDemoUrl || null,
        featured: data.featured,
        published: data.published,
        sortOrder: data.sortOrder,
      },
    });

    return NextResponse.json({ project }, { status: 201 });
  } catch (error) {
    console.error("Failed to create project:", error);
    return NextResponse.json({ error: "Failed to create project." }, { status: 500 });
  }
}
