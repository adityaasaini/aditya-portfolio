import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ProjectsShowcaseClient } from "@/components/ProjectsShowcaseClient";
import {
  getPublicProfile,
  getPublicResume,
  getPublishedProjects,
} from "@/lib/portfolio-data";

export const dynamic = "force-dynamic";

export default async function ProjectsPage() {
  const [profile, resume, projects] = await Promise.all([
    getPublicProfile(),
    getPublicResume(),
    getPublishedProjects(),
  ]);

  return (
    <div className="bg-[#050505] min-h-screen text-white font-dm">
      <div className="bg-grid" />
      <Navbar
        resumeDownloadUrl={resume.downloadUrl}
        resumeIsExternal={resume.isExternalDrive}
      />

      <section className="pt-32 pb-10 px-5 relative z-10 text-center">
        <div className="container mx-auto" data-aos="zoom-in" data-aos-duration="1000">
          <h3 className="text-lg text-[#00b894] font-bold mb-3 tracking-widest uppercase font-mono bg-[#00b894]/10 inline-block px-4 py-1.5 rounded-full border border-[#00b894]/30 shadow-[0_0_15px_rgba(0,184,148,0.2)]">
            <i className="fa fa-folder-open mr-2" /> My Work
          </h3>
          <h1 className="text-5xl md:text-7xl font-black mb-4 tracking-tight">
            Technical <span className="text-shimmer">Showcase.</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto font-medium">
            Explore my Full-Stack Development, AI-integrated Backend systems, and my own digital
            agency platform built with Java, Spring Boot, Next.js, and modern AI workflows.
          </p>
        </div>
      </section>

      {/* SPECIAL AGENCY SPOTLIGHT: BRANDGROWTH */}
      <section className="px-5 pb-12 relative z-10">
        <div className="container mx-auto max-w-7xl">
          <div
            className="glass-panel-adv overflow-hidden border border-[#00b894]/40 bg-gradient-to-br from-[#004d40]/25 via-[#0a0a0a]/95 to-[#050505] shadow-[0_0_50px_rgba(0,184,148,0.12)]"
            data-aos="fade-up"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 p-6 md:p-10">
              <div className="lg:col-span-7 text-left">
                <div className="flex flex-wrap items-center gap-2.5 mb-4">
                  <span className="px-3.5 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-widest bg-[#00b894] text-black shadow-[0_0_15px_rgba(0,184,148,0.4)]">
                    <i className="fa fa-rocket mr-1.5" /> My Agency Venture
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-white/5 text-[#00d2d3] border border-[#00d2d3]/30">
                    Founder &amp; Owner
                  </span>
                </div>

                <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight mb-3">
                  Brand<span className="text-[#00b894]">Growth</span>
                </h2>
                <p className="text-sm font-mono text-[#00d2d3] mb-4">
                  https://www.brandgrowth.tech/ • Jaipur, India &amp; Global (USA, UK, Canada)
                </p>
                <p className="text-gray-300 text-base md:text-lg leading-relaxed mb-6">
                  My own strategic technology &amp; AI automation agency delivering production-ready
                  AI Agents, high-converting Web &amp; Mobile Products, scalable Platform
                  Engineering, and Growth Systems for startups and enterprises worldwide.
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-7">
                  {[
                    { icon: "fa-android", label: "AI Agents" },
                    { icon: "fa-globe", label: "Web & Mobile" },
                    { icon: "fa-server", label: "Platform Eng." },
                    { icon: "fa-line-chart", label: "Growth & Scale" },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="rounded-xl bg-black/40 border border-white/10 px-3 py-2.5 text-center"
                    >
                      <i className={`fa ${item.icon} text-[#00b894] text-sm mb-1 block`} />
                      <span className="text-xs font-mono text-gray-200 font-semibold">
                        {item.label}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-4">
                  <a
                    href="https://www.brandgrowth.tech/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#00b894] hover:bg-white text-black font-bold py-3 px-7 rounded-full transition-all duration-300 shadow-[0_0_25px_rgba(0,184,148,0.35)] hover:scale-105 no-underline text-sm"
                  >
                    <i className="fa fa-external-link" /> Visit brandgrowth.tech
                  </a>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 bg-transparent border border-gray-600 hover:border-[#00b894] text-white hover:text-[#00b894] font-bold py-3 px-7 rounded-full transition-all duration-300 no-underline text-sm"
                  >
                    <i className="fa fa-envelope-o" /> Work With Us
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5">
                <a
                  href="https://www.brandgrowth.tech/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block relative rounded-2xl overflow-hidden border border-[#00b894]/30 group shadow-2xl"
                >
                  <img
                    src="/img/projects/brandgrowth-agency.jpg"
                    alt="BrandGrowth — AI & Digital Agency"
                    className="w-full h-64 md:h-72 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-5">
                    <div className="flex items-center justify-between w-full">
                      <span className="text-xs font-mono text-white/90">
                        Live Production Agency
                      </span>
                      <span className="text-xs font-mono text-[#00b894] font-bold">
                        brandgrowth.tech →
                      </span>
                    </div>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-6 px-5 relative z-10 mb-20">
        <div className="container mx-auto max-w-7xl">
          <ProjectsShowcaseClient projects={projects} />
        </div>
      </section>

      <Footer
        githubUrl={profile.githubUrl}
        linkedinUrl={profile.linkedinUrl}
        fullName={profile.fullName}
      />
    </div>
  );
}
