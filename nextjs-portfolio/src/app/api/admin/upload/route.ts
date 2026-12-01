import { NextResponse } from "next/server";
import { requireAdminApiSession } from "@/lib/admin-guard";
import { uploadProjectImage } from "@/lib/storage";

export async function POST(request: Request) {
  const guard = await requireAdminApiSession();
  if (guard.errorResponse) return guard.errorResponse;

  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "No image file provided." }, { status: 400 });
    }

    const result = await uploadProjectImage(file);
    return NextResponse.json(result, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Image upload failed.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
