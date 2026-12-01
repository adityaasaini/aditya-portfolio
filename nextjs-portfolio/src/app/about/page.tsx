import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { getPublicProfile, getPublicResume } from "@/lib/portfolio-data";

export const dynamic = "force-dynamic";

const TECH_PILLS = [
  { name: "Java 21", highlight: true },
  { name: "Spring Boot 3.3", highlight: true },
  { name: "Spring Security", highlight: true },
  { name: "PostgreSQL", highlight: true },
  { name: "Redis", highlight: false },
  { name: "Hibernate", highlight: false },
  { name: "OAuth2 & JWT", highlight: true },
  { name: "Gemini API", highlight: false },
  { name: "RAG & ChromaDB", highlight: false },
  { name: "Resilience4j", highlight: false },
  { name: "MySQL & MongoDB", highlight: false },
  { name: "React.js", highlight: false },
];

const CERTIFICATIONS = [
  {
    title: "Advanced Software Engineering Virtual Experience",
    issuer: "JPMorgan Chase & Co",
    date: "Sep 2025",
  },
  {
    title: "Core Java Certification",
    issuer: "Zeetron Networks",
    date: "Verified",
  },
  {
    title: "Cyber Job Simulation",
    issuer: "Deloitte Australia",
    date: "Sep 2025",
  },
  {
    title: "AI Foundations Associate",
    issuer: "Oracle",
    date: "Aug 2025",
  },
];

export default async function AboutPage() {
  const [profile, resume] = await Promise.all([
    getPublicProfile(),
    getPublicResume(),
  ]);

  const firstName = profile.fullName.split(" ")[0] || "Aditya";

  return (
    <div className="bg-[#050505] min-h-screen text-white font-dm">
      <div className="bg-grid" />
      <Navbar
        resumeDownloadUrl={resume.downloadUrl}
        resumeIsExternal={resume.isExternalDrive}
      />

      {/* HERO WITH 3D SERVER CORE */}
      <section className="pt-32 pb-16 px-5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#00b894] rounded-full mix-blend-screen filter blur-[150px] opacity-20 floating-blob" />

        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <div
              className="w-full md:w-5/12"
              data-aos="zoom-in"
              data-aos-duration="1200"
            >
              <div className="core-wrapper">
                <div className="core-ring ring-1" />
                <div className="core-ring ring-2" />
                <div className="core-ring ring-3" />
                <div className="core-center" />
                <i className="fa fa-code orbit-icon icon-1" />
                <i className="fa fa-database orbit-icon icon-2 text-[#00d2d3]" />
                <i className="fa fa-server orbit-icon icon-3 text-[#00b894]" />
              </div>
            </div>

            <div
              className="w-full md:w-7/12 text-center md:text-left"
              data-aos="fade-left"
              data-aos-duration="1000"
            >
              <h1 className="text-5xl md:text-7xl font-black mb-4 tracking-tight">
                I am <span className="text-shimmer">{firstName}.</span>
              </h1>
              <h3 className="text-xl text-[#00b894] font-bold mb-6 tracking-widest uppercase flex items-center justify-center md:justify-start gap-3 font-mono">
                <span className="w-12 h-1 bg-[#00b894] inline-block shadow-[0_0_10px_#00b894]" />{" "}
                {profile.whoAmITitle}
              </h3>

              <p className="text-gray-300 text-lg mb-4 leading-relaxed font-medium">
                {profile.aboutSummary}
              </p>
              <p className="text-gray-400 text-lg mb-10 leading-relaxed">
                {profile.aboutDetails}
              </p>

              <a
                className="group inline-flex items-center gap-3 bg-transparent border-2 border-[#00b894] text-white font-bold py-4 px-8 rounded-full hover:bg-[#00b894] hover:text-black transition-all duration-300 shadow-[0_0_20px_rgba(0,184,148,0.2)] hover:shadow-[0_0_30px_rgba(0,184,148,0.6)] no-underline"
                href={resume.downloadUrl}
                target={resume.isExternalDrive ? "_blank" : undefined}
                rel={resume.isExternalDrive ? "noopener noreferrer" : undefined}
                download={!resume.isExternalDrive ? "Aditya_Saini_Resume.pdf" : undefined}
              >
                <i className="fa fa-download transform group-hover:-translate-y-1 transition-transform duration-300" />{" "}
                {resume.label}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* TECH STACK PILLS */}
      <section className="py-16 px-5 relative z-10">
        <div className="container mx-auto" data-aos="fade-up">
          <h2 className="text-4xl font-black mb-10 text-center tracking-tight">
            Tech <span className="text-[#00b894]">Stack</span>
          </h2>
          <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto font-mono text-sm">
            {TECH_PILLS.map((pill) => (
              <span
                key={pill.name}
                className={`px-7 py-3.5 rounded-full font-bold hover:-translate-y-2 transition-all duration-300 cursor-pointer ${
                  pill.highlight
                    ? "border border-[#00b894]/50 bg-[#00b894]/10 text-white hover:bg-[#00b894] hover:text-black hover:shadow-[0_10px_20px_rgba(0,184,148,0.4)]"
                    : "border border-gray-700 bg-[rgba(255,255,255,0.03)] backdrop-blur-md text-gray-300 hover:bg-white hover:text-black"
                }`}
              >
                {pill.name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCE & EDUCATION TIMELINE */}
      <section className="py-20 px-5 relative z-10">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-4xl font-black mb-16 text-center tracking-tight">
            Experience &amp; <span className="text-[#00b894]">Journey</span>
          </h2>

          <div className="relative timeline-line pl-10" data-aos="fade-up">
            <div className="mb-12 relative group" data-aos="fade-left" data-aos-delay="100">
              <div className="absolute -left-[48px] top-4 w-10 h-10 bg-[#050505] border-2 border-[#00b894] pulse-dot rounded-full flex items-center justify-center text-[#00b894] z-10 transition-transform group-hover:scale-125">
                <i className="fa fa-briefcase text-sm" />
              </div>
              <div className="glass-panel-adv p-8">
                <span className="text-xs font-black tracking-widest text-[#00b894] mb-2 block uppercase font-mono">
                  Founder &amp; Owner • Live Agency
                </span>
                <h3 className="text-2xl font-bold mb-1 text-white">
                  Founder — BrandGrowth
                </h3>
                <p className="text-sm text-[#00d2d3] font-mono mb-3">
                  brandgrowth.tech • Jaipur &amp; Global Clients (USA, UK, Canada)
                </p>
                <p className="text-gray-400 text-base">
                  Leading a remote-first digital &amp; AI automation agency building AI agents,
                  custom web &amp; mobile products, and scalable platform engineering solutions.
                </p>
              </div>
            </div>

            <div className="mb-12 relative group" data-aos="fade-left" data-aos-delay="150">
              <div className="absolute -left-[48px] top-4 w-10 h-10 bg-[#050505] border-2 border-[#00b894] pulse-dot rounded-full flex items-center justify-center text-[#00b894] z-10 transition-transform group-hover:scale-125">
                <i className="fa fa-briefcase text-sm" />
              </div>
              <div className="glass-panel-adv p-8">
                <span className="text-xs font-black tracking-widest text-[#00b894] mb-2 block uppercase font-mono">
                  Feb 2026 – Jul 2026 (6 Months)
                </span>
                <h3 className="text-2xl font-bold mb-1 text-white">
                  Web Development Intern
                </h3>
                <p className="text-sm text-[#00d2d3] font-mono mb-3">
                  VRSoft Technologies Pvt. Ltd., Jaipur
                </p>
                <p className="text-gray-400 text-base">
                  Worked on production web development projects, gaining hands-on experience in
                  software development, coding standards, debugging, and testing while contributing
                  to real-world project implementations.
                </p>
              </div>
            </div>

            <div className="mb-12 relative group" data-aos="fade-left" data-aos-delay="200">
              <div className="absolute -left-[48px] top-4 w-10 h-10 bg-[#050505] border-2 border-[#00b894] pulse-dot rounded-full flex items-center justify-center text-[#00b894] z-10 transition-transform group-hover:scale-125">
                <i className="fa fa-graduation-cap text-sm" />
              </div>
              <div className="glass-panel-adv p-8">
                <span className="text-xs font-black tracking-widest text-[#00b894] mb-2 block uppercase font-mono">
                  2023 – 2026 (3-Year Degree)
                </span>
                <h3 className="text-2xl font-bold mb-1 text-white">
                  Bachelor of Computer Applications (BCA — 3 Years)
                </h3>
                <p className="text-sm text-[#00d2d3] font-mono mb-3">
                  University of Rajasthan, Jaipur
                </p>
                <p className="text-gray-400 text-base">
                  Built a strong computer science foundation in OOPs, Data Structures &amp;
                  Algorithms, relational databases, and backend software engineering.
                </p>
              </div>
            </div>

            <div className="mb-4 relative group" data-aos="fade-left" data-aos-delay="300">
              <div className="absolute -left-[48px] top-4 w-10 h-10 bg-[#050505] border-2 border-[#00b894] pulse-dot rounded-full flex items-center justify-center text-[#00b894] z-10 transition-transform group-hover:scale-125">
                <i className="fa fa-shield text-sm" />
              </div>
              <div className="glass-panel-adv p-8">
                <span className="text-xs font-black tracking-widest text-[#00b894] mb-2 block uppercase font-mono">
                  AI &amp; Security Systems
                </span>
                <h3 className="text-2xl font-bold mb-3 text-white">
                  Resilient Backends &amp; AI Orchestration
                </h3>
                <p className="text-gray-400 text-base">
                  Designed CodeReview AI with GitHub webhooks, HMAC-SHA256 verification, Groq LLaMA
                  3, and OAuth2 + JWT, alongside TripMind AI using Java 21, Redis, Resilience4j
                  circuit breakers, and Google Gemini API.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section className="py-12 px-5 relative z-10">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-4xl font-black mb-10 text-center tracking-tight">
            Verified <span className="text-[#00b894]">Certifications</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {CERTIFICATIONS.map((cert, idx) => (
              <div
                key={cert.title}
                className="glass-panel-adv p-6 flex flex-col justify-between"
                data-aos="fade-up"
                data-aos-delay={(idx + 1) * 100}
              >
                <div>
                  <span className="text-xs font-mono text-[#00b894] uppercase tracking-wider">
                    {cert.date}
                  </span>
                  <h4 className="text-lg font-bold text-white mt-2 mb-2">
                    {cert.title}
                  </h4>
                </div>
                <p className="text-sm text-gray-400 font-mono m-0">{cert.issuer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3-COLUMN SUMMARY CARDS */}
      <section className="py-20 px-5 relative z-10">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div
              className="glass-panel-adv p-10 group"
              data-aos="zoom-in"
              data-aos-delay="100"
            >
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#00b894] to-[#004d40] flex items-center justify-center mb-6 transform group-hover:rotate-12 transition-transform duration-300 shadow-lg">
                <i className="fa fa-database text-white text-2xl" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-white">Architecture</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Designing database schemas with PostgreSQL, MySQL &amp; Redis, managing relational
                data with Hibernate, and building resilient Spring Boot microservices.
              </p>
            </div>

            <div
              className="glass-panel-adv p-10 group"
              data-aos="zoom-in"
              data-aos-delay="200"
            >
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#00b894] to-[#004d40] flex items-center justify-center mb-6 transform group-hover:rotate-12 transition-transform duration-300 shadow-lg">
                <i className="fa fa-lock text-white text-2xl" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-white">Security</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Implementing Spring Security OAuth2 filter chains, JWT session management, and
                HMAC-SHA256 webhook signature validation.
              </p>
            </div>

            <div
              className="glass-panel-adv p-10 bg-gradient-to-br from-[#00b894]/20 to-transparent flex flex-col justify-center items-center text-center group"
              data-aos="zoom-in"
              data-aos-delay="300"
            >
              <h3 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#00b894] to-[#00d2d3] mb-2 transform group-hover:scale-110 transition-transform duration-300 font-mono">
                10+
              </h3>
              <p className="text-white font-bold tracking-widest uppercase text-sm mb-4 font-mono">
                Projects Deployed
              </p>
              <div className="w-16 h-1 bg-gradient-to-r from-transparent via-white to-transparent opacity-30 my-2" />
              <p className="text-gray-400 text-sm">
                Production deployments on Render and Vercel with clean, maintainable code.
              </p>
            </div>
          </div>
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
