import { NextResponse } from "next/server";
import { getPublishedProjects } from "@/lib/portfolio-data";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const featuredOnly = searchParams.get("featured") === "true";
  const projects = await getPublishedProjects({ featuredOnly });
  return NextResponse.json({ projects });
}
