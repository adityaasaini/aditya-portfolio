"use client";

import { useEffect, useRef, useState } from "react";

export function PhoneShowcase3D() {
  const [mode, setMode] = useState<"full" | "notif">("full");
  const modeRef = useRef<"full" | "notif">("full");
  const phoneRef = useRef<HTMLDivElement>(null);
  const screenRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);
  const angleRef = useRef<HTMLSpanElement>(null);
  const snooperRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    const phone = phoneRef.current;
    const screen = screenRef.current;
    const notif = notifRef.current;
    const angleVal = angleRef.current;
    const snooper = snooperRef.current;
    const container = containerRef.current;

    if (!phone || !screen || !notif || !angleVal || !container) return;

    let targetRx = 0;
    let targetRy = 0;
    let targetPriv = 0;
    let rx = 0;
    let ry = 0;
    let priv = 0;
    let hasInteracted = false;
    let time = 0;
    let rafId = 0;

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    const tick = () => {
      if (!hasInteracted) {
        time += 0.015;
        targetRy = Math.sin(time) * 20;
        targetRx = Math.cos(time * 0.8) * 10;
        const dist = Math.sqrt(targetRx * targetRx + targetRy * targetRy);
        const normDist = Math.min(dist / 40, 1);
        targetPriv = Math.pow(normDist, 1.3) * 0.95;
        angleVal.textContent = `${Math.round(normDist * 85)}\u00B0`;
      }

      rx = lerp(rx, targetRx, 0.08);
      ry = lerp(ry, targetRy, 0.08);
      priv = lerp(priv, targetPriv, 0.1);

      phone.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
      if (modeRef.current === "full") {
        screen.style.setProperty("--priv-opacity", String(priv));
        notif.style.setProperty("--notif-priv", "0");
      } else {
        screen.style.setProperty("--priv-opacity", "0");
        notif.style.setProperty("--notif-priv", String(priv));
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    const handleMouseMove = (e: MouseEvent) => {
      hasInteracted = true;
      if (snooper) {
        snooper.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
      }
      const rect = phone.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const maxDist = 300;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const normDist = Math.min(dist / maxDist, 1);
      const maxTilt = 35;

      targetRy = Math.max(-maxTilt, Math.min(maxTilt, (dx / maxDist) * maxTilt));
      targetRx = Math.max(-maxTilt, Math.min(maxTilt, -(dy / maxDist) * maxTilt));
      targetPriv = Math.pow(normDist, 1.3) * 0.95;
      angleVal.textContent = `${Math.round(normDist * 85)}\u00B0`;
    };

    const handleMouseLeave = () => {
      hasInteracted = false;
      targetRx = 0;
      targetRy = 0;
      targetPriv = 0;
      angleVal.textContent = "0\u00B0";
    };

    container.addEventListener("mousemove", handleMouseMove);
    container.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      cancelAnimationFrame(rafId);
      container.removeEventListener("mousemove", handleMouseMove);
      container.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  const cornerLayers = Array.from({ length: 16 }, (_, idx) => idx + 1);

  return (
    <div className="phone-showcase-container" ref={containerRef}>
      <div className="scene">
        <div className="phone" ref={phoneRef}>
          <div className="back" />
          <div className="edge edge-r" />
          <div className="edge edge-l" />
          <div className="edge edge-t" />
          <div className="edge edge-b" />

          {(["tl", "tr", "bl", "br"] as const).map((corner) => (
            <div key={corner} className={`corner corner-${corner}`}>
              {cornerLayers.map((z) => (
                <div
                  key={z}
                  className="c-layer"
                  style={{ transform: `translateZ(-${z}px)` }}
                />
              ))}
            </div>
          ))}

          <div className="bezel">
            <div className="inner">
              <div className="screen" ref={screenRef}>
                <div
                  className="wallpaper"
                  style={{
                    background: "linear-gradient(155deg, #00b894 0%, #004d40 100%)",
                  }}
                />
                <div className="status-bar">
                  <span className="time">12:45</span>
                  <div className="status-icons">
                    <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
                      <rect x="0" y="7" width="2.5" height="3" rx="0.5" fill="rgba(255,255,255,0.9)" />
                      <rect x="3.8" y="5" width="2.5" height="5" rx="0.5" fill="rgba(255,255,255,0.9)" />
                      <rect x="7.6" y="2.5" width="2.5" height="7.5" rx="0.5" fill="rgba(255,255,255,0.9)" />
                      <rect x="11.4" y="0" width="2.5" height="10" rx="0.5" fill="rgba(255,255,255,0.9)" />
                    </svg>
                    <svg width="20" height="10" viewBox="0 0 20 10" fill="none">
                      <rect x="0.5" y="0.5" width="16" height="9" rx="2" stroke="rgba(255,255,255,0.85)" strokeWidth="1" />
                      <rect x="2" y="2" width="13" height="6" rx="1" fill="rgba(255,255,255,0.85)" />
                      <rect x="17" y="3" width="2" height="4" rx="0.8" fill="rgba(255,255,255,0.85)" />
                    </svg>
                  </div>
                </div>

                <div className="notification" ref={notifRef}>
                  <div className="notif-header">
                    <div className="notif-icon">
                      <i className="fa fa-microchip text-white text-xs" />
                    </div>
                    <span className="notif-app">CoreMind AI</span>
                    <span className="notif-when">now</span>
                  </div>
                  <div className="notif-title">Home Secured &amp; Synced</div>
                  <div className="notif-body">
                    All IoT devices connected. Local data vault is encrypted and safe.
                  </div>
                </div>

                <div className="dock">
                  <div
                    className="dock-icon"
                    style={{ background: "linear-gradient(145deg, #00b894, #004d40)" }}
                  >
                    <i className="fa fa-home text-white" />
                  </div>
                  <div
                    className="dock-icon"
                    style={{ background: "linear-gradient(145deg, #333, #111)" }}
                  >
                    <i className="fa fa-lock text-white" />
                  </div>
                </div>

                <div className="home-bar" />
              </div>
            </div>
          </div>
        </div>

        <div className="panel">
          <div>
            <div className="panel-title">CoreMind Hub</div>
            <div className="panel-sub">Local AI Status</div>
          </div>
          <div className="mode-toggle">
            <button
              type="button"
              onClick={() => setMode("full")}
              className={`mode-btn ${mode === "full" ? "active" : ""}`}
            >
              System
            </button>
            <button
              type="button"
              onClick={() => setMode("notif")}
              className={`mode-btn ${mode === "notif" ? "active" : ""}`}
            >
              Alerts
            </button>
          </div>
          <div className="angle-readout">
            Network{" "}
            <span className="angle-val text-[#00b894]" ref={angleRef}>
              0&deg;
            </span>
          </div>
        </div>
      </div>

      <div id="snooper" ref={snooperRef}>
        👀
      </div>
    </div>
  );
}
