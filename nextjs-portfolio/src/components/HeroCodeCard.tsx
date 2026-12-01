"use client";

import { useState } from "react";

export function HeroCodeCard() {
  const [pingResult, setPingResult] = useState<{
    status: string;
    stack: string;
    latencyMs: number;
  } | null>(null);
  const [loading, setLoading] = useState(false);

  async function handlePing() {
    setLoading(true);
    const start = performance.now();
    try {
      const res = await fetch("/api/health");
      const data = (await res.json()) as { status?: string; stack?: string };
      const latencyMs = Math.max(1, Math.round(performance.now() - start));
      setPingResult({
        status: data.status || "System Secure & Running!",
        stack: data.stack || "Next.js + Prisma + PostgreSQL",
        latencyMs,
      });
    } catch {
      setPingResult({
        status: "Endpoint Unreachable",
        stack: "Check server status",
        latencyMs: 0,
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="relative flex justify-center items-center">
      <div className="glass-panel p-6 rounded-2xl border border-[#00b894]/30 w-full max-w-md floating-blob relative z-10 bg-[#080808]/90 backdrop-blur-md text-left shadow-[0_0_30px_rgba(0,184,148,0.15)]">
        <div className="flex items-center justify-between gap-2 mb-4 border-b border-gray-800 pb-3">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <div className="w-3 h-3 rounded-full bg-yellow-500" />
            <div className="w-3 h-3 rounded-full bg-green-500" />
          </div>
          <button
            type="button"
            onClick={handlePing}
            disabled={loading}
            className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-[#00b894]/15 text-[#00b894] border border-[#00b894]/30 hover:bg-[#00b894] hover:text-black transition cursor-pointer"
          >
            {loading ? "Pinging..." : "▶ Run /status"}
          </button>
        </div>

        <pre className="text-sm font-mono leading-relaxed overflow-x-auto text-gray-300">
          <span className="text-purple-400">@RestController</span>
          {"\n"}
          <span className="text-purple-400">@RequestMapping</span>(
          <span className="text-green-400">&quot;/api/v1/system&quot;</span>)
          {"\n"}
          <span className="text-blue-400">public class</span>{" "}
          <span className="text-yellow-400">SystemController</span> {"{\n\n"}
          {"    "}
          <span className="text-purple-400">@Autowired</span>
          {"\n"}
          {"    "}
          <span className="text-blue-400">private</span>{" "}
          <span className="text-yellow-400">SecurityService</span> securityService;
          {"\n\n"}
          {"    "}
          <span className="text-purple-400">@GetMapping</span>(
          <span className="text-green-400">&quot;/status&quot;</span>)
          {"\n"}
          {"    "}
          <span className="text-blue-400">public</span> ResponseEntity&lt;String&gt;{" "}
          <span className="text-blue-200">checkStatus</span>() {"{\n"}
          {"        "}
          <span className="text-gray-500">{"// Processing incoming request..."}</span>
          {"\n"}
          {"        "}
          <span className="text-blue-400">return</span> ResponseEntity.ok(
          <span className="text-green-400">&quot;System Secure &amp; Running!&quot;</span>);
          {"\n    }\n}"}
        </pre>

        {pingResult && (
          <div className="mt-4 pt-3 border-t border-gray-800 text-xs font-mono text-[#00b894] flex flex-col gap-1">
            <div className="flex items-center justify-between">
              <span>200 OK • {pingResult.status}</span>
              <span className="text-gray-400">{pingResult.latencyMs}ms</span>
            </div>
            <span className="text-[11px] text-gray-400">{pingResult.stack}</span>
          </div>
        )}
      </div>

      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-[#00b894]/20 rounded-full filter blur-[60px] -z-10" />
    </div>
  );
}
