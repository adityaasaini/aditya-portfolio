import { z } from "zod";

export function isValidHttpUrl(value: string): boolean {
  try {
    const parsed = new URL(value);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

export function isValidImageSrc(value: string): boolean {
  if (!value) return true;
  if (value.startsWith("/img/") || value.startsWith("/uploads/")) {
    return !value.includes("..");
  }
  return isValidHttpUrl(value);
}

const DRIVE_HOSTS = new Set([
  "drive.google.com",
  "docs.google.com",
  "drive.usercontent.google.com",
]);

export function isValidGoogleDriveUrl(value: string): boolean {
  if (!isValidHttpUrl(value)) return false;
  try {
    const parsed = new URL(value);
    return DRIVE_HOSTS.has(parsed.hostname.toLowerCase());
  } catch {
    return false;
  }
}

export function extractGoogleDriveFileId(url: string): string | null {
  try {
    const parsed = new URL(url);
    const fileMatch = parsed.pathname.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
    if (fileMatch?.[1]) return fileMatch[1];

    const docMatch = parsed.pathname.match(/\/document\/d\/([a-zA-Z0-9_-]+)/);
    if (docMatch?.[1]) return docMatch[1];

    const idParam = parsed.searchParams.get("id");
    if (idParam && /^[a-zA-Z0-9_-]+$/.test(idParam)) return idParam;

    return null;
  } catch {
    return null;
  }
}

export function normalizeGoogleDriveUrls(driveUrl: string): {
  originalUrl: string;
  previewUrl: string;
  downloadUrl: string;
  fileId: string | null;
} {
  const trimmed = driveUrl.trim();
  const fileId = extractGoogleDriveFileId(trimmed);
  if (!fileId) {
    return {
      originalUrl: trimmed,
      previewUrl: trimmed,
      downloadUrl: trimmed,
      fileId: null,
    };
  }

  if (trimmed.includes("docs.google.com/document/")) {
    return {
      originalUrl: trimmed,
      previewUrl: `https://docs.google.com/document/d/${fileId}/preview`,
      downloadUrl: `https://docs.google.com/document/d/${fileId}/export?format=pdf`,
      fileId,
    };
  }

  return {
    originalUrl: trimmed,
    previewUrl: `https://drive.google.com/file/d/${fileId}/preview`,
    downloadUrl: `https://drive.google.com/uc?export=download&id=${fileId}`,
    fileId,
  };
}

const optionalUrlSchema = z
  .string()
  .trim()
  .max(500, "URL is too long")
  .refine((val) => val === "" || isValidHttpUrl(val), {
    message: "Must be a valid http:// or https:// URL",
  })
  .optional()
  .default("");

export const projectInputSchema = z.object({
  title: z.string().trim().min(2, "Title must be at least 2 characters").max(120),
  description: z
    .string()
    .trim()
    .min(10, "Description must be at least 10 characters")
    .max(4000),
  imageUrl: z
    .string()
    .trim()
    .max(500, "Image URL is too long")
    .refine((val) => isValidImageSrc(val), {
      message: "Image URL must be a valid http(s) URL or local upload path",
    })
    .optional()
    .default(""),
  technologies: z
    .union([z.array(z.string().trim().min(1).max(40)), z.string()])
    .transform((val) => {
      if (Array.isArray(val)) {
        return val.map((item) => item.trim()).filter(Boolean).slice(0, 15);
      }
      return val
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean)
        .slice(0, 15);
    }),
  githubUrl: optionalUrlSchema,
  liveDemoUrl: optionalUrlSchema,
  featured: z.boolean().optional().default(false),
  published: z.boolean().optional().default(true),
  sortOrder: z.coerce.number().int().min(0).max(9999).optional().default(0),
});

export const resumeInputSchema = z.object({
  driveUrl: z
    .string()
    .trim()
    .min(1, "Google Drive URL is required")
    .max(500)
    .refine((val) => isValidGoogleDriveUrl(val), {
      message: "Please enter a valid Google Drive or Google Docs URL (drive.google.com or docs.google.com)",
    }),
  label: z.string().trim().min(2).max(50).optional().default("Download Resume"),
});

export const profileInputSchema = z.object({
  fullName: z.string().trim().min(2).max(80),
  headline: z.string().trim().min(2).max(120),
  heroTagline: z.string().trim().min(10).max(500),
  whoAmITitle: z.string().trim().min(2).max(120),
  whoAmIDescription: z.string().trim().min(10).max(1000),
  aboutSummary: z.string().trim().min(10).max(1500),
  aboutDetails: z.string().trim().min(10).max(2000),
  email: z.string().trim().email("Enter a valid email address").max(120),
  phone: z.string().trim().min(5).max(30),
  location: z.string().trim().min(2).max(120),
  availabilityText: z.string().trim().min(2).max(200),
  githubUrl: z
    .string()
    .trim()
    .refine((val) => isValidHttpUrl(val), { message: "GitHub URL must be valid http(s) URL" }),
  linkedinUrl: z
    .string()
    .trim()
    .refine((val) => isValidHttpUrl(val), { message: "LinkedIn URL must be valid http(s) URL" }),
});

export const contactInputSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(60),
  email: z.string().trim().email("Please enter a valid email address").max(100),
  subject: z.string().trim().min(2, "Subject must be at least 2 characters").max(120),
  message: z.string().trim().min(5, "Message must be at least 5 characters").max(2000),
});

export const loginInputSchema = z.object({
  username: z.string().trim().min(2, "Username is required").max(60),
  password: z.string().min(4, "Password is required").max(120),
});

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(4, "Current password is required"),
  newPassword: z
    .string()
    .min(8, "New password must be at least 8 characters")
    .max(120),
});
