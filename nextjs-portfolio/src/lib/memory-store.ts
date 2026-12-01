import {
  DEFAULT_PROFILE,
  FALLBACK_PROJECTS,
  type PublicProfile,
  type PublicProject,
} from "@/lib/defaults";

export interface MemoryProject extends PublicProject {
  createdAt: Date;
  updatedAt: Date;
}

export interface MemoryContactMessage {
  id: number;
  name: string;
  email: string;
  subject: string;
  message: string;
  isRead: boolean;
  createdAt: Date;
}

export interface MemoryResumeSetting {
  driveUrl: string;
  label: string;
  updatedAt: Date | null;
}

export interface MemoryStore {
  profile: PublicProfile;
  projects: MemoryProject[];
  nextProjectId: number;
  resume: MemoryResumeSetting;
  messages: MemoryContactMessage[];
  nextMessageId: number;
  adminUsername: string;
  adminPassword: string;
}

const globalForMemory = globalThis as unknown as {
  __portfolioMemoryStore?: MemoryStore;
};

export function isDatabaseDisabled(): boolean {
  const skip = process.env.SKIP_DB?.trim().toLowerCase();
  if (skip === "true" || skip === "1" || skip === "yes") return true;
  if (!process.env.DATABASE_URL?.trim()) return true;
  return false;
}

export function getMemoryStore(): MemoryStore {
  if (!globalForMemory.__portfolioMemoryStore) {
    const now = new Date();
    globalForMemory.__portfolioMemoryStore = {
      profile: { ...DEFAULT_PROFILE },
      projects: FALLBACK_PROJECTS.map((p) => ({
        ...p,
        technologies: [...p.technologies],
        createdAt: now,
        updatedAt: now,
      })),
      nextProjectId: FALLBACK_PROJECTS.length + 1,
      resume: {
        driveUrl:
          "https://drive.google.com/file/d/1-bIe7T-qsrvUkC18i4O6Sw7ZXZu-hfkv/view?usp=drive_link",
        label: "Download Resume",
        updatedAt: null,
      },
      messages: [],
      nextMessageId: 1,
      adminUsername: process.env.ADMIN_USERNAME?.trim() || "admin",
      adminPassword: process.env.ADMIN_PASSWORD || "ChangeMe@123!",
    };
  }
  return globalForMemory.__portfolioMemoryStore;
}
