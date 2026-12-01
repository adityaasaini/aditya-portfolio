import { NextResponse } from "next/server";
import { getPublicResume } from "@/lib/portfolio-data";

export async function GET() {
  const resume = await getPublicResume();
  return NextResponse.json(resume);
}
