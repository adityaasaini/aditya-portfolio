import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";

const ALLOWED_MIME_TYPES: Record<string, string> = {
  "image/jpeg": ".jpg",
  "image/jpg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
  "image/gif": ".gif",
};

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5MB

export interface UploadedImageResult {
  url: string;
  provider: "cloudinary" | "vercel-blob" | "local";
}

export async function uploadProjectImage(file: File): Promise<UploadedImageResult> {
  const ext = ALLOWED_MIME_TYPES[file.type];
  if (!ext) {
    throw new Error("Unsupported image format. Allowed: JPG, PNG, WebP, GIF.");
  }

  if (file.size > MAX_FILE_SIZE_BYTES) {
    throw new Error("Image file exceeds maximum 5MB limit.");
  }

  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  // 1. Cloudinary (if configured)
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME?.trim();
  const cloudApiKey = process.env.CLOUDINARY_API_KEY?.trim();
  const cloudApiSecret = process.env.CLOUDINARY_API_SECRET?.trim();

  if (cloudName && cloudApiKey && cloudApiSecret) {
    const timestamp = Math.floor(Date.now() / 1000).toString();
    const folder = "portfolio-projects";
    const signatureBase = `folder=${folder}&timestamp=${timestamp}${cloudApiSecret}`;
    const signature = crypto.createHash("sha1").update(signatureBase).digest("hex");

    const formData = new FormData();
    formData.append("file", new Blob([buffer], { type: file.type }), file.name);
    formData.append("api_key", cloudApiKey);
    formData.append("timestamp", timestamp);
    formData.append("folder", folder);
    formData.append("signature", signature);

    const res = await fetch(
      `https://api.cloudinary.com/v1_1/${encodeURIComponent(cloudName)}/image/upload`,
      { method: "POST", body: formData }
    );
    if (!res.ok) {
      const errBody = await res.text();
      throw new Error(`Cloudinary upload failed: ${errBody}`);
    }
    const data = (await res.json()) as { secure_url?: string };
    if (!data.secure_url) {
      throw new Error("Cloudinary response did not contain secure_url.");
    }
    return { url: data.secure_url, provider: "cloudinary" };
  }

  // 2. Vercel Blob (if configured)
  const blobToken = process.env.BLOB_READ_WRITE_TOKEN?.trim();
  if (blobToken) {
    const filename = `projects/${crypto.randomUUID()}${ext}`;
    const res = await fetch(`https://blob.vercel-storage.com/${filename}`, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${blobToken}`,
        "Content-Type": file.type,
        "x-api-version": "7",
      },
      body: buffer,
    });
    if (!res.ok) {
      const errBody = await res.text();
      throw new Error(`Vercel Blob upload failed: ${errBody}`);
    }
    const data = (await res.json()) as { url?: string };
    if (!data.url) {
      throw new Error("Vercel Blob response missing url.");
    }
    return { url: data.url, provider: "vercel-blob" };
  }

  // 3. Local public/uploads/projects fallback
  const safeFileName = `${crypto.randomUUID()}${ext}`;
  const uploadDir = path.join(process.cwd(), "public", "uploads", "projects");
  await fs.mkdir(uploadDir, { recursive: true });
  await fs.writeFile(path.join(uploadDir, safeFileName), buffer);

  return {
    url: `/uploads/projects/${safeFileName}`,
    provider: "local",
  };
}
