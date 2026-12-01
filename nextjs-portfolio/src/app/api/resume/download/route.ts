import { NextResponse } from "next/server";
import { getPublicResume } from "@/lib/portfolio-data";

export async function GET(request: Request) {
  const resume = await getPublicResume();

  if (resume.isExternalDrive && resume.downloadUrl) {
    return NextResponse.redirect(resume.downloadUrl, { status: 302 });
  }

  return NextResponse.redirect(new URL("/resume/Myresume.pdf", request.url), { status: 302 });
}
