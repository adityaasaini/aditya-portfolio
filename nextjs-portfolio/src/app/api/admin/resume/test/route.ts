import { NextResponse } from "next/server";
import { requireAdminApiSession } from "@/lib/admin-guard";
import { isValidGoogleDriveUrl, normalizeGoogleDriveUrls } from "@/lib/validation";

export async function POST(request: Request) {
  const guard = await requireAdminApiSession();
  if (guard.errorResponse) return guard.errorResponse;

  try {
    const body = (await request.json()) as { driveUrl?: string };
    const driveUrl = body.driveUrl?.trim() || "";

    if (!isValidGoogleDriveUrl(driveUrl)) {
      return NextResponse.json(
        {
          ok: false,
          error: "URL must be a valid Google Drive or Google Docs link.",
        },
        { status: 400 }
      );
    }

    const normalized = normalizeGoogleDriveUrls(driveUrl);

    try {
      const checkRes = await fetch(normalized.previewUrl, {
        method: "HEAD",
        redirect: "manual",
      });
      const status = checkRes.status;
      const isLoginRedirect =
        status >= 300 &&
        status < 400 &&
        (checkRes.headers.get("location") || "").includes("accounts.google.com");

      if (isLoginRedirect || status === 401 || status === 403 || status === 404) {
        return NextResponse.json({
          ok: false,
          status,
          normalized,
          message:
            "This Google Drive link appears private or restricted. Set sharing to 'Anyone with the link -> Viewer' in Google Drive.",
        });
      }

      return NextResponse.json({
        ok: true,
        status,
        normalized,
        message: "Google Drive URL is valid and reachable!",
      });
    } catch {
      return NextResponse.json({
        ok: true,
        status: null,
        normalized,
        message:
          "Google Drive URL format is valid. Please verify in Preview that 'Anyone with the link' access is enabled.",
      });
    }
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }
}
