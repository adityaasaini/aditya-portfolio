"use client";

import { useEffect, useRef, useState } from "react";

interface StatItem {
  target: number;
  label: string;
}

const STATS: StatItem[] = [
  { target: 10, label: "Projects Completed" },
  { target: 15, label: "Tech Learned" },
  { target: 300, label: "GitHub Commits" },
  { target: 3, label: "Years Coding" },
];

export function StatsCounter() {
  const sectionRef = useRef<HTMLElement>(null);
  const [counts, setCounts] = useState<number[]>(STATS.map(() => 0));
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const duration = 1200;
          const startTime = performance.now();

          const step = (now: number) => {
            const progress = Math.min(1, (now - startTime) / duration);
            setCounts(STATS.map((s) => Math.ceil(s.target * progress)));
            if (progress < 1) {
              requestAnimationFrame(step);
            } else {
              setCounts(STATS.map((s) => s.target));
            }
          };

          requestAnimationFrame(step);
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-16 px-5 bg-gradient-to-r from-[#004d40] to-[#050505] border-y border-gray-800"
      id="stats-container"
    >
      <div className="container mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {STATS.map((stat, idx) => (
            <div key={stat.label} data-aos="zoom-in" data-aos-delay={(idx + 1) * 100}>
              <h3 className="text-5xl font-black text-white mb-2">
                <span>{counts[idx]}</span>+
              </h3>
              <p className="text-[#00b894] font-bold uppercase tracking-wider text-sm">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
