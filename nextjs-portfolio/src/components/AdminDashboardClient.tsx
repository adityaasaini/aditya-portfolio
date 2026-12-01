"use client";

import { useCallback, useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

type TabKey = "projects" | "resume" | "profile" | "messages" | "security";

interface AdminProject {
  id: number;
  title: string;
  description: string;
  imageUrl: string | null;
  technologies: string[];
  githubUrl: string | null;
  liveDemoUrl: string | null;
  featured: boolean;
  published: boolean;
  sortOrder: number;
}

interface AdminMessage {
  id: number;
  name: string;
  email: string;
  subject: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

interface ProfileFormState {
  fullName: string;
  headline: string;
  heroTagline: string;
  whoAmITitle: string;
  whoAmIDescription: string;
  aboutSummary: string;
  aboutDetails: string;
  email: string;
  phone: string;
  location: string;
  availabilityText: string;
  githubUrl: string;
  linkedinUrl: string;
}

const EMPTY_PROJECT_FORM = {
  title: "",
  description: "",
  imageUrl: "",
  technologies: "",
  githubUrl: "",
  liveDemoUrl: "",
  featured: false,
  published: true,
  sortOrder: 0,
};

export function AdminDashboardClient({ username }: { username: string }) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TabKey>("projects");
  const [toast, setToast] = useState<{ type: "success" | "error"; text: string } | null>(
    null
  );

  // Projects state
  const [projects, setProjects] = useState<AdminProject[]>([]);
  const [loadingProjects, setLoadingProjects] = useState(true);
  const [editingProjectId, setEditingProjectId] = useState<number | null>(null);
  const [projectForm, setProjectForm] = useState(EMPTY_PROJECT_FORM);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [savingProject, setSavingProject] = useState(false);

  // Resume state
  const [driveUrl, setDriveUrl] = useState("");
  const [resumeLabel, setResumeLabel] = useState("Download Resume");
  const [resumePreviewInfo, setResumePreviewInfo] = useState<{
    previewUrl: string;
    downloadUrl: string;
    message?: string;
    ok?: boolean;
  } | null>(null);
  const [savingResume, setSavingResume] = useState(false);
  const [testingResume, setTestingResume] = useState(false);

  // Profile state
  const [profileForm, setProfileForm] = useState<ProfileFormState>({
    fullName: "",
    headline: "",
    heroTagline: "",
    whoAmITitle: "",
    whoAmIDescription: "",
    aboutSummary: "",
    aboutDetails: "",
    email: "",
    phone: "",
    location: "",
    availabilityText: "",
    githubUrl: "",
    linkedinUrl: "",
  });
  const [savingProfile, setSavingProfile] = useState(false);

  // Messages state
  const [messages, setMessages] = useState<AdminMessage[]>([]);
  const [loadingMessages, setLoadingMessages] = useState(true);

  // Security state
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [savingPassword, setSavingPassword] = useState(false);

  const showToast = useCallback((type: "success" | "error", text: string) => {
    setToast({ type, text });
    setTimeout(() => setToast(null), 5000);
  }, []);

  const loadAllAdminData = useCallback(async () => {
    setLoadingProjects(true);
    setLoadingMessages(true);
    try {
      const [projRes, resumeRes, profileRes, msgRes] = await Promise.all([
        fetch("/api/admin/projects"),
        fetch("/api/admin/resume"),
        fetch("/api/admin/profile"),
        fetch("/api/admin/messages"),
      ]);

      if (projRes.status === 401) {
        router.push("/admin/login");
        return;
      }

      if (projRes.ok) {
        const data = (await projRes.json()) as { projects: AdminProject[] };
        setProjects(data.projects || []);
      }

      if (resumeRes.ok) {
        const data = (await resumeRes.json()) as {
          driveUrl: string;
          label: string;
          normalized?: { previewUrl: string; downloadUrl: string } | null;
        };
        setDriveUrl(data.driveUrl || "");
        setResumeLabel(data.label || "Download Resume");
        if (data.normalized) {
          setResumePreviewInfo(data.normalized);
        }
      }

      if (profileRes.ok) {
        const data = (await profileRes.json()) as { profile: ProfileFormState };
        if (data.profile) setProfileForm(data.profile);
      }

      if (msgRes.ok) {
        const data = (await msgRes.json()) as { messages: AdminMessage[] };
        setMessages(data.messages || []);
      }
    } catch {
      showToast("error", "Failed to load admin data. Check PostgreSQL connection.");
    } finally {
      setLoadingProjects(false);
      setLoadingMessages(false);
    }
  }, [router, showToast]);

  useEffect(() => {
    void loadAllAdminData();
  }, [loadAllAdminData]);

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  async function handleImageUpload(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingImage(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      const data = (await res.json()) as { url?: string; provider?: string; error?: string };
      if (!res.ok || !data.url) {
        showToast("error", data.error || "Image upload failed.");
      } else {
        setProjectForm((prev) => ({ ...prev, imageUrl: data.url || "" }));
        showToast("success", `Image uploaded (${data.provider}).`);
      }
    } catch {
      showToast("error", "Network error during image upload.");
    } finally {
      setUploadingImage(false);
    }
  }

  async function handleProjectSubmit(e: FormEvent) {
    e.preventDefault();
    setSavingProject(true);
    try {
      const url = editingProjectId
        ? `/api/admin/projects/${editingProjectId}`
        : "/api/admin/projects";
      const method = editingProjectId ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(projectForm),
      });

      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        showToast("error", data.error || "Failed to save project.");
      } else {
        showToast(
          "success",
          editingProjectId ? "Project updated successfully!" : "Project added successfully!"
        );
        setEditingProjectId(null);
        setProjectForm(EMPTY_PROJECT_FORM);
        await loadAllAdminData();
      }
    } catch {
      showToast("error", "Failed to save project.");
    } finally {
      setSavingProject(false);
    }
  }

  function startEditProject(p: AdminProject) {
    setEditingProjectId(p.id);
    setProjectForm({
      title: p.title,
      description: p.description,
      imageUrl: p.imageUrl || "",
      technologies: p.technologies.join(", "),
      githubUrl: p.githubUrl || "",
      liveDemoUrl: p.liveDemoUrl || "",
      featured: p.featured,
      published: p.published,
      sortOrder: p.sortOrder,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function toggleProjectFlag(
    project: AdminProject,
    field: "published" | "featured"
  ) {
    try {
      const res = await fetch(`/api/admin/projects/${project.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ [field]: !project[field] }),
      });
      if (!res.ok) {
        showToast("error", `Failed to update ${field} status.`);
        return;
      }
      setProjects((prev) =>
        prev.map((item) =>
          item.id === project.id ? { ...item, [field]: !item[field] } : item
        )
      );
      showToast("success", `Project ${field} status updated.`);
    } catch {
      showToast("error", "Network error updating project.");
    }
  }

  async function handleDeleteProject(id: number) {
    if (!window.confirm("Are you sure you want to delete this project?")) return;
    try {
      const res = await fetch(`/api/admin/projects/${id}`, { method: "DELETE" });
      if (!res.ok) {
        showToast("error", "Failed to delete project.");
        return;
      }
      setProjects((prev) => prev.filter((p) => p.id !== id));
      if (editingProjectId === id) {
        setEditingProjectId(null);
        setProjectForm(EMPTY_PROJECT_FORM);
      }
      showToast("success", "Project deleted.");
    } catch {
      showToast("error", "Failed to delete project.");
    }
  }

  async function handleResumeSave(e: FormEvent) {
    e.preventDefault();
    setSavingResume(true);
    try {
      const res = await fetch("/api/admin/resume", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ driveUrl, label: resumeLabel }),
      });
      const data = (await res.json()) as {
        error?: string;
        normalized?: { previewUrl: string; downloadUrl: string };
      };
      if (!res.ok) {
        showToast("error", data.error || "Failed to save resume URL.");
      } else {
        if (data.normalized) setResumePreviewInfo(data.normalized);
        showToast("success", "Google Drive Resume URL saved!");
      }
    } catch {
      showToast("error", "Failed to save resume URL.");
    } finally {
      setSavingResume(false);
    }
  }

  async function handleResumeTest() {
    setTestingResume(true);
    try {
      const res = await fetch("/api/admin/resume/test", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ driveUrl }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
        normalized?: { previewUrl: string; downloadUrl: string };
      };
      if (!res.ok) {
        showToast("error", data.error || "Invalid Google Drive URL.");
      } else {
        if (data.normalized) {
          setResumePreviewInfo({
            ...data.normalized,
            ok: data.ok,
            message: data.message,
          });
        }
        showToast(data.ok ? "success" : "error", data.message || "Tested URL.");
      }
    } catch {
      showToast("error", "Failed to test Google Drive URL.");
    } finally {
      setTestingResume(false);
    }
  }

  async function handleProfileSave(e: FormEvent) {
    e.preventDefault();
    setSavingProfile(true);
    try {
      const res = await fetch("/api/admin/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(profileForm),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        showToast("error", data.error || "Failed to save profile.");
      } else {
        showToast("success", "Profile updated successfully!");
      }
    } catch {
      showToast("error", "Failed to update profile.");
    } finally {
      setSavingProfile(false);
    }
  }

  async function handleToggleMessageRead(msg: AdminMessage) {
    try {
      const res = await fetch(`/api/admin/messages/${msg.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isRead: !msg.isRead }),
      });
      if (res.ok) {
        setMessages((prev) =>
          prev.map((m) => (m.id === msg.id ? { ...m, isRead: !m.isRead } : m))
        );
      }
    } catch {
      showToast("error", "Failed to update message status.");
    }
  }

  async function handleDeleteMessage(id: number) {
    if (!window.confirm("Delete this contact message?")) return;
    try {
      const res = await fetch(`/api/admin/messages/${id}`, { method: "DELETE" });
      if (res.ok) {
        setMessages((prev) => prev.filter((m) => m.id !== id));
        showToast("success", "Message deleted.");
      }
    } catch {
      showToast("error", "Failed to delete message.");
    }
  }

  async function handleChangePassword(e: FormEvent) {
    e.preventDefault();
    setSavingPassword(true);
    try {
      const res = await fetch("/api/admin/change-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      const data = (await res.json()) as { message?: string; error?: string };
      if (!res.ok) {
        showToast("error", data.error || "Failed to change password.");
      } else {
        showToast("success", data.message || "Password changed successfully!");
        setCurrentPassword("");
        setNewPassword("");
      }
    } catch {
      showToast("error", "Network error changing password.");
    } finally {
      setSavingPassword(false);
    }
  }

  const unreadCount = messages.filter((m) => !m.isRead).length;
  const publishedCount = projects.filter((p) => p.published).length;
  const featuredCount = projects.filter((p) => p.featured).length;

  return (
    <div className="min-h-screen bg-[#080808] text-white font-dm">
      {/* Top Admin Header */}
      <header className="border-b border-white/10 bg-[#0d0d0d]/90 backdrop-blur-md sticky top-0 z-50">
        <div className="container mx-auto px-5 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="text-xl font-extrabold font-mono">
              Aditya<span className="text-[#00b894]">.</span> Admin
            </span>
            <span className="text-xs px-2.5 py-1 rounded-full bg-[#00b894]/15 text-[#00b894] border border-[#00b894]/30 font-mono">
              @{username}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              target="_blank"
              className="px-4 py-2 rounded-lg border border-white/15 hover:border-[#00b894] text-sm text-gray-200 hover:text-[#00b894] transition no-underline"
            >
              <i className="fa fa-external-link mr-1" /> View Site
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="px-4 py-2 rounded-lg bg-red-500/20 border border-red-500/40 text-red-300 hover:bg-red-500 hover:text-white text-sm font-bold transition cursor-pointer"
            >
              <i className="fa fa-sign-out mr-1" /> Logout
            </button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-5 py-8 max-w-6xl">
        {/* Summary Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="glass-panel p-5">
            <p className="text-xs text-gray-400 uppercase font-mono">Total Projects</p>
            <p className="text-3xl font-black text-white mt-1">{projects.length}</p>
          </div>
          <div className="glass-panel p-5">
            <p className="text-xs text-gray-400 uppercase font-mono">Published / Featured</p>
            <p className="text-3xl font-black text-[#00b894] mt-1">
              {publishedCount} / {featuredCount}
            </p>
          </div>
          <div className="glass-panel p-5">
            <p className="text-xs text-gray-400 uppercase font-mono">Unread Messages</p>
            <p className="text-3xl font-black text-[#00d2d3] mt-1">{unreadCount}</p>
          </div>
          <div className="glass-panel p-5">
            <p className="text-xs text-gray-400 uppercase font-mono">Resume Drive Link</p>
            <p className="text-sm font-bold text-white mt-2 truncate">
              {driveUrl ? "Configured" : "Using Fallback PDF"}
            </p>
          </div>
        </div>

        {/* Toast Notification */}
        {toast && (
          <div
            className={`mb-6 p-4 rounded-xl border flex items-center justify-between ${
              toast.type === "success"
                ? "bg-[#00b894]/15 border-[#00b894]/50 text-white"
                : "bg-red-500/15 border-red-500/50 text-red-200"
            }`}
          >
            <span className="font-medium text-sm">{toast.text}</span>
            <button
              type="button"
              onClick={() => setToast(null)}
              className="text-white/60 hover:text-white bg-transparent border-0 cursor-pointer"
            >
              <i className="fa fa-times" />
            </button>
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 mb-8 border-b border-white/10 pb-4">
          {(
            [
              { key: "projects", label: "Projects", icon: "fa-code" },
              { key: "resume", label: "Resume (Drive)", icon: "fa-file-pdf-o" },
              { key: "profile", label: "Profile & Bio", icon: "fa-user" },
              {
                key: "messages",
                label: `Messages${unreadCount > 0 ? ` (${unreadCount})` : ""}`,
                icon: "fa-envelope",
              },
              { key: "security", label: "Security", icon: "fa-key" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={`px-5 py-2.5 rounded-xl font-bold text-sm transition cursor-pointer flex items-center gap-2 border ${
                activeTab === tab.key
                  ? "bg-[#00b894] text-black border-[#00b894]"
                  : "bg-white/5 text-gray-300 border-white/10 hover:border-[#00b894]/40"
              }`}
            >
              <i className={`fa ${tab.icon}`} /> {tab.label}
            </button>
          ))}
        </div>

        {/* TAB 1: PROJECTS MANAGEMENT */}
        {activeTab === "projects" && (
          <div className="space-y-8">
            <div className="glass-panel p-6 md:p-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-white">
                  {editingProjectId ? "Edit Project" : "Add New Project"}
                </h2>
                {editingProjectId && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingProjectId(null);
                      setProjectForm(EMPTY_PROJECT_FORM);
                    }}
                    className="text-sm text-gray-400 hover:text-white bg-white/5 px-3 py-1.5 rounded-lg border border-white/10 cursor-pointer"
                  >
                    Cancel Edit
                  </button>
                )}
              </div>

              <form onSubmit={handleProjectSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="text-xs font-mono text-gray-400 block mb-1.5">
                      Project Title *
                    </label>
                    <input
                      type="text"
                      className="dark-input"
                      placeholder="e.g. CodeReview AI"
                      value={projectForm.title}
                      onChange={(e) =>
                        setProjectForm((prev) => ({ ...prev, title: e.target.value }))
                      }
                      required
                    />
                  </div>
                  <div>
                    <label className="text-xs font-mono text-gray-400 block mb-1.5">
                      Technologies Used (comma-separated) *
                    </label>
                    <input
                      type="text"
                      className="dark-input"
                      placeholder="Spring Boot, PostgreSQL, Groq API, OAuth2"
                      value={projectForm.technologies}
                      onChange={(e) =>
                        setProjectForm((prev) => ({
                          ...prev,
                          technologies: e.target.value,
                        }))
                      }
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-mono text-gray-400 block mb-1.5">
                    Description *
                  </label>
                  <textarea
                    rows={4}
                    className="dark-input"
                    placeholder="Describe architecture, features, and impact..."
                    value={projectForm.description}
                    onChange={(e) =>
                      setProjectForm((prev) => ({ ...prev, description: e.target.value }))
                    }
                    required
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="text-xs font-mono text-gray-400 block mb-1.5">
                      Project Image URL (or upload below)
                    </label>
                    <input
                      type="text"
                      className="dark-input"
                      placeholder="https://... or /uploads/projects/..."
                      value={projectForm.imageUrl}
                      onChange={(e) =>
                        setProjectForm((prev) => ({ ...prev, imageUrl: e.target.value }))
                      }
                    />
                  </div>
                  <div>
                    <label className="text-xs font-mono text-gray-400 block mb-1.5">
                      Upload Image File (JPG/PNG/WebP, max 5MB)
                    </label>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp,image/gif"
                      onChange={handleImageUpload}
                      disabled={uploadingImage}
                      className="dark-input text-sm file:mr-4 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-[#00b894] file:text-black file:font-bold"
                    />
                  </div>
                </div>

                {projectForm.imageUrl && (
                  <div className="flex items-center gap-4">
                    <img
                      src={projectForm.imageUrl}
                      alt="Preview"
                      className="w-32 h-20 object-cover rounded-lg border border-white/15"
                    />
                    <span className="text-xs text-gray-400 font-mono">
                      Image Preview Ready
                    </span>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  <div>
                    <label className="text-xs font-mono text-gray-400 block mb-1.5">
                      GitHub URL
                    </label>
                    <input
                      type="url"
                      className="dark-input"
                      placeholder="https://github.com/..."
                      value={projectForm.githubUrl}
                      onChange={(e) =>
                        setProjectForm((prev) => ({ ...prev, githubUrl: e.target.value }))
                      }
                    />
                  </div>
                  <div>
                    <label className="text-xs font-mono text-gray-400 block mb-1.5">
                      Live Demo URL
                    </label>
                    <input
                      type="url"
                      className="dark-input"
                      placeholder="https://..."
                      value={projectForm.liveDemoUrl}
                      onChange={(e) =>
                        setProjectForm((prev) => ({
                          ...prev,
                          liveDemoUrl: e.target.value,
                        }))
                      }
                    />
                  </div>
                  <div>
                    <label className="text-xs font-mono text-gray-400 block mb-1.5">
                      Display Order
                    </label>
                    <input
                      type="number"
                      min={0}
                      className="dark-input"
                      value={projectForm.sortOrder}
                      onChange={(e) =>
                        setProjectForm((prev) => ({
                          ...prev,
                          sortOrder: Number(e.target.value) || 0,
                        }))
                      }
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-6 pt-2">
                  <label className="flex items-center gap-2 cursor-pointer text-sm">
                    <input
                      type="checkbox"
                      checked={projectForm.published}
                      onChange={(e) =>
                        setProjectForm((prev) => ({
                          ...prev,
                          published: e.target.checked,
                        }))
                      }
                      className="w-4 h-4 accent-[#00b894]"
                    />
                    <span>Published (Visible on Public Site)</span>
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer text-sm">
                    <input
                      type="checkbox"
                      checked={projectForm.featured}
                      onChange={(e) =>
                        setProjectForm((prev) => ({
                          ...prev,
                          featured: e.target.checked,
                        }))
                      }
                      className="w-4 h-4 accent-[#00b894]"
                    />
                    <span>Featured on Home Page</span>
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={savingProject || uploadingImage}
                  className="bg-[#00b894] hover:bg-white text-black font-bold py-3 px-8 rounded-xl transition cursor-pointer disabled:opacity-60"
                >
                  {savingProject
                    ? "Saving..."
                    : editingProjectId
                    ? "Update Project"
                    : "Create Project"}
                </button>
              </form>
            </div>

            {/* Projects List */}
            <div className="glass-panel p-6 md:p-8">
              <h3 className="text-xl font-bold mb-5">All Projects ({projects.length})</h3>
              {loadingProjects ? (
                <p className="text-gray-400 text-sm">Loading projects...</p>
              ) : projects.length === 0 ? (
                <p className="text-gray-400 text-sm">No projects yet. Add one above.</p>
              ) : (
                <div className="space-y-4">
                  {projects.map((p) => (
                    <div
                      key={p.id}
                      className="p-4 rounded-xl bg-black/40 border border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
                    >
                      <div className="flex items-start gap-4">
                        {p.imageUrl ? (
                          <img
                            src={p.imageUrl}
                            alt={p.title}
                            className="w-20 h-14 object-cover rounded-lg border border-white/10 flex-shrink-0"
                          />
                        ) : (
                          <div className="w-20 h-14 rounded-lg bg-white/5 flex items-center justify-center text-[#00b894] flex-shrink-0">
                            <i className="fa fa-code" />
                          </div>
                        )}
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <h4 className="font-bold text-white text-lg m-0">{p.title}</h4>
                            <span
                              className={`text-[10px] font-mono px-2 py-0.5 rounded-full uppercase ${
                                p.published
                                  ? "bg-[#00b894]/20 text-[#00b894]"
                                  : "bg-gray-700 text-gray-300"
                              }`}
                            >
                              {p.published ? "Published" : "Draft"}
                            </span>
                            {p.featured && (
                              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-yellow-500/20 text-yellow-300 uppercase">
                                ★ Featured
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-gray-400 font-mono mt-1">
                            {p.technologies.join(" • ")}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => toggleProjectFlag(p, "published")}
                          className="px-3 py-1.5 rounded-lg text-xs font-bold bg-white/5 hover:bg-white/15 border border-white/10 cursor-pointer text-white"
                        >
                          {p.published ? "Unpublish" : "Publish"}
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleProjectFlag(p, "featured")}
                          className="px-3 py-1.5 rounded-lg text-xs font-bold bg-white/5 hover:bg-yellow-500/20 border border-white/10 cursor-pointer text-yellow-300"
                        >
                          {p.featured ? "Unfeature" : "Feature"}
                        </button>
                        <button
                          type="button"
                          onClick={() => startEditProject(p)}
                          className="px-3 py-1.5 rounded-lg text-xs font-bold bg-[#00b894]/20 hover:bg-[#00b894] border border-[#00b894]/40 cursor-pointer text-[#00b894] hover:text-black transition"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteProject(p.id)}
                          className="px-3 py-1.5 rounded-lg text-xs font-bold bg-red-500/20 hover:bg-red-500 border border-red-500/40 cursor-pointer text-red-300 hover:text-white transition"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 2: RESUME MANAGEMENT */}
        {activeTab === "resume" && (
          <div className="glass-panel p-6 md:p-8 max-w-3xl">
            <h2 className="text-2xl font-bold mb-2">Google Drive Resume URL</h2>
            <p className="text-sm text-gray-400 mb-6">
              Connect your Google Drive resume link to the public{" "}
              <strong className="text-white">Download Resume</strong> buttons across the
              portfolio. Make sure Google Drive sharing is set to{" "}
              <strong className="text-[#00b894]">Anyone with the link → Viewer</strong>.
            </p>

            <form onSubmit={handleResumeSave} className="space-y-5">
              <div>
                <label className="text-xs font-mono text-gray-400 block mb-1.5">
                  Google Drive Share URL *
                </label>
                <input
                  type="url"
                  className="dark-input"
                  placeholder="https://drive.google.com/file/d/YOUR_FILE_ID/view?usp=sharing"
                  value={driveUrl}
                  onChange={(e) => setDriveUrl(e.target.value)}
                  required
                />
              </div>

              <div>
                <label className="text-xs font-mono text-gray-400 block mb-1.5">
                  Button Label
                </label>
                <input
                  type="text"
                  className="dark-input"
                  value={resumeLabel}
                  onChange={(e) => setResumeLabel(e.target.value)}
                  required
                />
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="submit"
                  disabled={savingResume}
                  className="bg-[#00b894] hover:bg-white text-black font-bold py-3 px-7 rounded-xl transition cursor-pointer disabled:opacity-60"
                >
                  {savingResume ? "Saving..." : "Save Resume URL"}
                </button>
                <button
                  type="button"
                  onClick={handleResumeTest}
                  disabled={testingResume || !driveUrl}
                  className="border border-[#00b894] text-[#00b894] hover:bg-[#00b894] hover:text-black font-bold py-3 px-6 rounded-xl transition cursor-pointer disabled:opacity-50"
                >
                  {testingResume ? "Testing..." : "Test & Preview URL"}
                </button>
              </div>
            </form>

            {resumePreviewInfo && (
              <div className="mt-6 p-4 rounded-xl bg-black/40 border border-white/10 space-y-2 text-xs font-mono">
                {resumePreviewInfo.message && (
                  <p
                    className={
                      resumePreviewInfo.ok ? "text-[#00b894]" : "text-yellow-300"
                    }
                  >
                    {resumePreviewInfo.message}
                  </p>
                )}
                <div className="flex flex-wrap gap-4 pt-1">
                  <a
                    href={resumePreviewInfo.previewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#00d2d3] underline"
                  >
                    Open Preview Tab <i className="fa fa-external-link ml-1" />
                  </a>
                  <a
                    href={resumePreviewInfo.downloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#00b894] underline"
                  >
                    Test Direct Download <i className="fa fa-download ml-1" />
                  </a>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: PROFILE MANAGEMENT */}
        {activeTab === "profile" && (
          <div className="glass-panel p-6 md:p-8">
            <h2 className="text-2xl font-bold mb-6">Profile &amp; Portfolio Content</h2>
            <form onSubmit={handleProfileSave} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="text-xs font-mono text-gray-400 block mb-1.5">
                    Full Name
                  </label>
                  <input
                    type="text"
                    className="dark-input"
                    value={profileForm.fullName}
                    onChange={(e) =>
                      setProfileForm((p) => ({ ...p, fullName: e.target.value }))
                    }
                    required
                  />
                </div>
                <div>
                  <label className="text-xs font-mono text-gray-400 block mb-1.5">
                    Hero Headline
                  </label>
                  <input
                    type="text"
                    className="dark-input"
                    value={profileForm.headline}
                    onChange={(e) =>
                      setProfileForm((p) => ({ ...p, headline: e.target.value }))
                    }
                    required
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-mono text-gray-400 block mb-1.5">
                  Hero Tagline
                </label>
                <textarea
                  rows={2}
                  className="dark-input"
                  value={profileForm.heroTagline}
                  onChange={(e) =>
                    setProfileForm((p) => ({ ...p, heroTagline: e.target.value }))
                  }
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="text-xs font-mono text-gray-400 block mb-1.5">
                    Who Am I Title
                  </label>
                  <input
                    type="text"
                    className="dark-input"
                    value={profileForm.whoAmITitle}
                    onChange={(e) =>
                      setProfileForm((p) => ({ ...p, whoAmITitle: e.target.value }))
                    }
                    required
                  />
                </div>
                <div>
                  <label className="text-xs font-mono text-gray-400 block mb-1.5">
                    Availability Status
                  </label>
                  <input
                    type="text"
                    className="dark-input"
                    value={profileForm.availabilityText}
                    onChange={(e) =>
                      setProfileForm((p) => ({ ...p, availabilityText: e.target.value }))
                    }
                    required
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-mono text-gray-400 block mb-1.5">
                  Home &quot;Who am I?&quot; Description
                </label>
                <textarea
                  rows={3}
                  className="dark-input"
                  value={profileForm.whoAmIDescription}
                  onChange={(e) =>
                    setProfileForm((p) => ({ ...p, whoAmIDescription: e.target.value }))
                  }
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="text-xs font-mono text-gray-400 block mb-1.5">
                    About Page Summary
                  </label>
                  <textarea
                    rows={4}
                    className="dark-input"
                    value={profileForm.aboutSummary}
                    onChange={(e) =>
                      setProfileForm((p) => ({ ...p, aboutSummary: e.target.value }))
                    }
                    required
                  />
                </div>
                <div>
                  <label className="text-xs font-mono text-gray-400 block mb-1.5">
                    About Page Details
                  </label>
                  <textarea
                    rows={4}
                    className="dark-input"
                    value={profileForm.aboutDetails}
                    onChange={(e) =>
                      setProfileForm((p) => ({ ...p, aboutDetails: e.target.value }))
                    }
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div>
                  <label className="text-xs font-mono text-gray-400 block mb-1.5">
                    Email
                  </label>
                  <input
                    type="email"
                    className="dark-input"
                    value={profileForm.email}
                    onChange={(e) =>
                      setProfileForm((p) => ({ ...p, email: e.target.value }))
                    }
                    required
                  />
                </div>
                <div>
                  <label className="text-xs font-mono text-gray-400 block mb-1.5">
                    Phone
                  </label>
                  <input
                    type="text"
                    className="dark-input"
                    value={profileForm.phone}
                    onChange={(e) =>
                      setProfileForm((p) => ({ ...p, phone: e.target.value }))
                    }
                    required
                  />
                </div>
                <div>
                  <label className="text-xs font-mono text-gray-400 block mb-1.5">
                    Location
                  </label>
                  <input
                    type="text"
                    className="dark-input"
                    value={profileForm.location}
                    onChange={(e) =>
                      setProfileForm((p) => ({ ...p, location: e.target.value }))
                    }
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="text-xs font-mono text-gray-400 block mb-1.5">
                    GitHub Profile URL
                  </label>
                  <input
                    type="url"
                    className="dark-input"
                    value={profileForm.githubUrl}
                    onChange={(e) =>
                      setProfileForm((p) => ({ ...p, githubUrl: e.target.value }))
                    }
                    required
                  />
                </div>
                <div>
                  <label className="text-xs font-mono text-gray-400 block mb-1.5">
                    LinkedIn Profile URL
                  </label>
                  <input
                    type="url"
                    className="dark-input"
                    value={profileForm.linkedinUrl}
                    onChange={(e) =>
                      setProfileForm((p) => ({ ...p, linkedinUrl: e.target.value }))
                    }
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={savingProfile}
                className="bg-[#00b894] hover:bg-white text-black font-bold py-3 px-8 rounded-xl transition cursor-pointer disabled:opacity-60"
              >
                {savingProfile ? "Saving..." : "Save Profile Changes"}
              </button>
            </form>
          </div>
        )}

        {/* TAB 4: CONTACT MESSAGES */}
        {activeTab === "messages" && (
          <div className="glass-panel p-6 md:p-8">
            <h2 className="text-2xl font-bold mb-6">
              Contact Messages ({messages.length})
            </h2>
            {loadingMessages ? (
              <p className="text-gray-400 text-sm">Loading messages...</p>
            ) : messages.length === 0 ? (
              <p className="text-gray-400 text-sm">No contact messages yet.</p>
            ) : (
              <div className="space-y-4">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`p-5 rounded-xl border transition ${
                      msg.isRead
                        ? "bg-black/30 border-white/10"
                        : "bg-[#00b894]/10 border-[#00b894]/40"
                    }`}
                  >
                    <div className="flex flex-col md:flex-row justify-between gap-4">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h4 className="font-bold text-white text-lg m-0">{msg.name}</h4>
                          <span className="text-xs font-mono text-[#00d2d3]">
                            {msg.email}
                          </span>
                          <span
                            className={`text-[10px] font-mono px-2 py-0.5 rounded-full uppercase ${
                              msg.isRead
                                ? "bg-gray-700 text-gray-300"
                                : "bg-[#00b894] text-black font-bold"
                            }`}
                          >
                            {msg.isRead ? "Read" : "New"}
                          </span>
                        </div>
                        <p className="text-sm font-semibold text-[#00b894]">
                          {msg.subject}
                        </p>
                        <p className="text-sm text-gray-300 whitespace-pre-wrap pt-1">
                          {msg.message}
                        </p>
                        <p className="text-xs text-gray-500 font-mono pt-1">
                          {new Date(msg.createdAt).toLocaleString()}
                        </p>
                      </div>

                      <div className="flex md:flex-col gap-2 justify-start flex-shrink-0">
                        <button
                          type="button"
                          onClick={() => handleToggleMessageRead(msg)}
                          className="px-3 py-1.5 rounded-lg text-xs font-bold bg-white/5 hover:bg-[#00b894] hover:text-black border border-white/15 text-white transition cursor-pointer"
                        >
                          {msg.isRead ? "Mark Unread" : "Mark Read"}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteMessage(msg.id)}
                          className="px-3 py-1.5 rounded-lg text-xs font-bold bg-red-500/20 hover:bg-red-500 border border-red-500/40 text-red-300 hover:text-white transition cursor-pointer"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 5: SECURITY */}
        {activeTab === "security" && (
          <div className="glass-panel p-6 md:p-8 max-w-xl">
            <h2 className="text-2xl font-bold mb-2">Change Admin Password</h2>
            <p className="text-sm text-gray-400 mb-6">
              Passwords are hashed with bcrypt before storing in PostgreSQL.
            </p>
            <form onSubmit={handleChangePassword} className="space-y-4">
              <div>
                <label className="text-xs font-mono text-gray-400 block mb-1.5">
                  Current Password
                </label>
                <input
                  type="password"
                  className="dark-input"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  required
                />
              </div>
              <div>
                <label className="text-xs font-mono text-gray-400 block mb-1.5">
                  New Password (min 8 characters)
                </label>
                <input
                  type="password"
                  minLength={8}
                  className="dark-input"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  required
                />
              </div>
              <button
                type="submit"
                disabled={savingPassword}
                className="bg-[#00b894] hover:bg-white text-black font-bold py-3 px-7 rounded-xl transition cursor-pointer disabled:opacity-60"
              >
                {savingPassword ? "Updating..." : "Update Password"}
              </button>
            </form>
          </div>
        )}
      </main>
    </div>
  );
}
