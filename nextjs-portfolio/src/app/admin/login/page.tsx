"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setError(data.error || "Invalid username or password");
      } else {
        router.push("/admin");
        router.refresh();
      }
    } catch {
      setError("Network error while logging in.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4"
      style={{
        background: "linear-gradient(135deg, #00b894 0%, #004d40 100%)",
      }}
    >
      <div className="bg-white/95 rounded-[25px] p-10 md:p-12 shadow-[0_20px_50px_rgba(0,0,0,0.2)] w-full max-w-[400px] text-center text-[#2c3e50]">
        <div className="text-[50px] text-[#00b894] mb-4">
          <i className="fa fa-user-circle" />
        </div>

        <h2 className="text-2xl font-extrabold mb-2 text-[#2c3e50]">Admin Login</h2>
        <p className="text-gray-500 text-sm mb-6">Welcome back, Aditya!</p>

        {error && (
          <div className="text-[#d63031] bg-[#fff5f5] p-3 rounded-[10px] text-sm mb-5 font-semibold flex items-center justify-center gap-2">
            <i className="fa fa-exclamation-triangle" /> {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="username"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            className="w-full rounded-full px-6 py-3 border-2 border-[#e0f2f1] focus:border-[#00b894] focus:outline-none text-gray-800 transition"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full rounded-full px-6 py-3 border-2 border-[#e0f2f1] focus:border-[#00b894] focus:outline-none text-gray-800 transition"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#00b894] hover:bg-[#004d40] text-white rounded-full py-3 font-extrabold uppercase tracking-wider shadow-[0_4px_15px_rgba(0,184,148,0.3)] transition-all cursor-pointer disabled:opacity-60"
          >
            {loading ? "Signing in..." : "Login"} <i className="fa fa-sign-in ml-1" />
          </button>
        </form>

        <div className="mt-6">
          <Link
            href="/"
            className="text-sm text-gray-500 hover:text-[#00b894] transition no-underline"
          >
            <i className="fa fa-arrow-left mr-1" /> Back to Portfolio Site
          </Link>
        </div>
      </div>
    </div>
  );
}
