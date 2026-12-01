import { prisma } from "@/lib/prisma";
import { normalizeGoogleDriveUrls } from "@/lib/validation";
import {
  DEFAULT_PROFILE,
  FALLBACK_PROJECTS,
  type PublicProfile,
  type PublicProject,
  type PublicResume,
} from "@/lib/defaults";
import { getMemoryStore, isDatabaseDisabled } from "@/lib/memory-store";

export {
  DEFAULT_PROFILE,
  FALLBACK_PROJECTS,
  type PublicProfile,
  type PublicProject,
  type PublicResume,
};

export async function getPublicProfile(): Promise<PublicProfile> {
  if (isDatabaseDisabled()) {
    return { ...getMemoryStore().profile };
  }

  try {
    const profile = await prisma.profileSetting.findUnique({ where: { id: 1 } });
    if (!profile) return DEFAULT_PROFILE;
    return {
      fullName: profile.fullName,
      headline: profile.headline,
      heroTagline: profile.heroTagline,
      whoAmITitle: profile.whoAmITitle,
      whoAmIDescription: profile.whoAmIDescription,
      aboutSummary: profile.aboutSummary,
      aboutDetails: profile.aboutDetails,
      email: profile.email,
      phone: profile.phone,
      location: profile.location,
      availabilityText: profile.availabilityText,
      githubUrl: profile.githubUrl,
      linkedinUrl: profile.linkedinUrl,
    };
  } catch {
    return DEFAULT_PROFILE;
  }
}

export async function getPublicResume(): Promise<PublicResume> {
  if (isDatabaseDisabled()) {
    const resume = getMemoryStore().resume;
    const driveUrl = resume.driveUrl.trim();
    const label = resume.label.trim() || "Download Resume";
    if (driveUrl) {
      const normalized = normalizeGoogleDriveUrls(driveUrl);
      return {
        driveUrl: normalized.originalUrl,
        downloadUrl: normalized.downloadUrl,
        previewUrl: normalized.previewUrl,
        label,
        isExternalDrive: true,
      };
    }
    return {
      driveUrl: "/resume/Myresume.pdf",
      downloadUrl: "/resume/Myresume.pdf",
      previewUrl: "/resume/Myresume.pdf",
      label,
      isExternalDrive: false,
    };
  }

  try {
    const resume = await prisma.resumeSetting.findUnique({ where: { id: 1 } });
    const driveUrl = resume?.driveUrl?.trim() || "";
    const label = resume?.label?.trim() || "Download Resume";

    if (driveUrl) {
      const normalized = normalizeGoogleDriveUrls(driveUrl);
      return {
        driveUrl: normalized.originalUrl,
        downloadUrl: normalized.downloadUrl,
        previewUrl: normalized.previewUrl,
        label,
        isExternalDrive: true,
      };
    }
  } catch {
    // Fallback to bundled PDF when DB is not yet configured
  }

  const defaultDriveUrl =
    "https://drive.google.com/file/d/1-bIe7T-qsrvUkC18i4O6Sw7ZXZu-hfkv/view?usp=drive_link";
  const normalizedDefault = normalizeGoogleDriveUrls(defaultDriveUrl);

  return {
    driveUrl: normalizedDefault.originalUrl,
    downloadUrl: normalizedDefault.downloadUrl,
    previewUrl: normalizedDefault.previewUrl,
    label: "Download Resume",
    isExternalDrive: true,
  };
}

export async function getPublishedProjects(options?: {
  featuredOnly?: boolean;
}): Promise<PublicProject[]> {
  if (isDatabaseDisabled()) {
    const rows = getMemoryStore()
      .projects.filter((p) => p.published && (!options?.featuredOnly || p.featured))
      .sort((a, b) => {
        if (a.featured !== b.featured) return a.featured ? -1 : 1;
        if (a.sortOrder !== b.sortOrder) return a.sortOrder - b.sortOrder;
        return b.createdAt.getTime() - a.createdAt.getTime();
      });

    return rows.map((row) => ({
      id: row.id,
      title: row.title,
      description: row.description,
      imageUrl: row.imageUrl,
      technologies: [...row.technologies],
      githubUrl: row.githubUrl,
      liveDemoUrl: row.liveDemoUrl,
      featured: row.featured,
      published: row.published,
      sortOrder: row.sortOrder,
    }));
  }

  try {
    const rows = await prisma.project.findMany({
      where: {
        published: true,
        ...(options?.featuredOnly ? { featured: true } : {}),
      },
      orderBy: [{ featured: "desc" }, { sortOrder: "asc" }, { createdAt: "desc" }],
    });

    return rows.map((row) => ({
      id: row.id,
      title: row.title,
      description: row.description,
      imageUrl: row.imageUrl,
      technologies: row.technologies,
      githubUrl: row.githubUrl,
      liveDemoUrl: row.liveDemoUrl,
      featured: row.featured,
      published: row.published,
      sortOrder: row.sortOrder,
    }));
  } catch {
    return options?.featuredOnly
      ? FALLBACK_PROJECTS.filter((p) => p.featured)
      : FALLBACK_PROJECTS;
  }
}
