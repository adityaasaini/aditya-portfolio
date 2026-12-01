import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { HeroCodeCard } from "@/components/HeroCodeCard";
import { PhoneShowcase3D } from "@/components/PhoneShowcase3D";
import { StatsCounter } from "@/components/StatsCounter";
import {
  getPublicProfile,
  getPublicResume,
  getPublishedProjects,
} from "@/lib/portfolio-data";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [profile, resume, featuredProjects] = await Promise.all([
    getPublicProfile(),
    getPublicResume(),
    getPublishedProjects({ featuredOnly: true }),
  ]);

  const headlineParts = profile.headline.trim().split(" ");
  const headlineLast = headlineParts.length > 1 ? headlineParts.pop() : "";
  const headlineFirst = headlineParts.join(" ");

  return (
    <div className="bg-[#050505] min-h-screen text-white">
      <Navbar
        resumeDownloadUrl={resume.downloadUrl}
        resumeIsExternal={resume.isExternalDrive}
      />

      {/* HERO SECTION */}
      <section className="min-h-[90vh] flex items-center relative overflow-hidden px-5">
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#00b894] rounded-full mix-blend-screen filter blur-[150px] opacity-30 floating-blob" />
        <div
          className="absolute top-40 right-10 w-80 h-80 bg-blue-900 rounded-full mix-blend-screen filter blur-[150px] opacity-10 floating-blob"
          style={{ animationDelay: "2s" }}
        />

        <div className="container mx-auto relative z-10 pt-24">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div
              className="w-full lg:w-3/5"
              data-aos="zoom-out"
              data-aos-duration="1200"
            >
              <p className="text-[#00b894] font-bold tracking-[0.3em] uppercase mb-4 pl-1">
                {profile.fullName}
              </p>
              <h1 className="text-4xl md:text-6xl font-extrabold font-mono mb-6 leading-tight tracking-tighter">
                {headlineFirst} <br />
                <span className="glow-text">{headlineLast || "Developer."}</span>
              </h1>
              <p className="text-gray-400 text-xl max-w-2xl mb-10 leading-relaxed border-l-4 border-[#00b894] pl-6">
                {profile.heroTagline}
              </p>

              <div className="flex flex-col sm:flex-row flex-wrap gap-4 sm:gap-5 items-stretch sm:items-center">
                <Link
                  href="/projects"
                  className="bg-[#00b894] hover:bg-white hover:text-black text-white font-bold py-3 px-8 rounded-full transition-all duration-300 shadow-[0_0_20px_rgba(0,184,148,0.3)] hover:scale-105 text-center no-underline"
                >
                  View Projects
                </Link>
                <Link
                  href="/contact"
                  className="bg-transparent border border-gray-500 hover:border-[#00b894] text-white font-bold py-3 px-8 rounded-full transition-all duration-300 hover:scale-105 text-center no-underline"
                >
                  Contact Me
                </Link>
                <a
                  href={resume.downloadUrl}
                  target={resume.isExternalDrive ? "_blank" : undefined}
                  rel={resume.isExternalDrive ? "noopener noreferrer" : undefined}
                  download={!resume.isExternalDrive ? "Aditya_Saini_Resume.pdf" : undefined}
                  className="text-[#00b894] flex items-center justify-center gap-2 hover:text-white transition-colors duration-300 font-bold sm:ml-4 no-underline py-2"
                >
                  {resume.label} <i className="fa fa-download" />
                </a>
              </div>
            </div>

            <div
              className="w-full lg:w-2/5 hidden lg:block"
              data-aos="fade-left"
              data-aos-duration="1200"
            >
              <HeroCodeCard />
            </div>
          </div>
        </div>
      </section>

      {/* WHO AM I SECTION */}
      <section className="py-20 px-5 relative z-10">
        <div className="container mx-auto">
          <div
            className="glass-panel p-10 md:p-16 flex flex-col md:flex-row items-center gap-12"
            data-aos="fade-up"
            data-aos-duration="1000"
          >
            <div className="w-full md:w-2/3">
              <h2 className="text-4xl font-bold mb-6">
                Who am <span className="text-[#00b894]">I?</span>
              </h2>
              <p className="text-gray-400 text-lg mb-4 leading-relaxed">
                <strong className="text-white">{profile.whoAmITitle}</strong> —{" "}
                {profile.location}.
              </p>
              <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                {profile.whoAmIDescription}
              </p>
              <Link
                href="/about"
                className="text-[#00b894] font-bold hover:text-white transition flex items-center gap-2 text-lg w-max pb-1 border-b-2 border-[#00b894] hover:border-white no-underline"
              >
                Read More <i className="fa fa-long-arrow-right mt-1" />
              </Link>
            </div>

            <div className="w-full md:w-1/3 flex justify-center items-center">
              <div className="relative w-48 h-48 flex items-center justify-center group cursor-pointer">
                <div className="absolute inset-0 rounded-full border-2 border-dashed border-[#00b894]/40 animate-[spin_10s_linear_infinite] group-hover:border-[#00b894] transition-colors duration-500" />
                <div className="absolute inset-3 rounded-full border-2 border-t-[#00d2d3] border-b-[#00b894] border-l-transparent border-r-transparent animate-[spin_4s_linear_infinite_reverse] opacity-70" />
                <div className="absolute inset-6 bg-[#00b894]/10 rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(0,184,148,0.2)] group-hover:shadow-[0_0_50px_rgba(0,184,148,0.6)] backdrop-blur-sm animate-[pulse_2s_ease-in-out_infinite] transition-shadow duration-500">
                  <i className="fa fa-code text-5xl text-[#00b894] group-hover:scale-110 transition-transform duration-300" />
                </div>
                <div className="absolute top-2 right-6 w-2 h-2 bg-[#00d2d3] rounded-full animate-ping" />
                <div className="absolute bottom-4 left-6 w-3 h-3 bg-[#00b894] rounded-full animate-pulse opacity-50" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TECH STACK SECTION */}
      <section className="py-20 px-5 bg-[#080808]">
        <div className="container mx-auto">
          <div className="text-center mb-16" data-aos="fade-down">
            <h2 className="text-4xl md:text-5xl font-black mb-4">
              Tech <span className="text-[#00b894]">Stack</span>
            </h2>
            <p className="text-gray-500">
              Tools and technologies I use to build scalable, AI-integrated backend systems.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="glass-panel p-8" data-aos="flip-left" data-aos-delay="100">
              <h3 className="text-xl font-bold text-[#00b894] mb-4 border-b border-gray-700 pb-2">
                <i className="fa fa-code mr-2" /> Languages
              </h3>
              <ul className="text-gray-300 space-y-3 font-semibold list-none p-0 m-0">
                <li>
                  <i className="fa fa-check-circle text-gray-600 mr-2" /> Java (Java 21)
                </li>
                <li>
                  <i className="fa fa-check-circle text-gray-600 mr-2" /> SQL
                </li>
                <li>
                  <i className="fa fa-check-circle text-gray-600 mr-2" /> TypeScript / JS
                </li>
              </ul>
            </div>

            <div className="glass-panel p-8" data-aos="flip-left" data-aos-delay="200">
              <h3 className="text-xl font-bold text-[#00b894] mb-4 border-b border-gray-700 pb-2">
                <i className="fa fa-cogs mr-2" /> Backend
              </h3>
              <ul className="text-gray-300 space-y-3 font-semibold list-none p-0 m-0">
                <li>
                  <i className="fa fa-check-circle text-gray-600 mr-2" /> Spring Boot &amp; Security
                </li>
                <li>
                  <i className="fa fa-check-circle text-gray-600 mr-2" /> REST APIs &amp; OAuth2 / JWT
                </li>
                <li>
                  <i className="fa fa-check-circle text-gray-600 mr-2" /> Hibernate &amp; Resilience4j
                </li>
              </ul>
            </div>

            <div className="glass-panel p-8" data-aos="flip-left" data-aos-delay="300">
              <h3 className="text-xl font-bold text-[#00b894] mb-4 border-b border-gray-700 pb-2">
                <i className="fa fa-database mr-2" /> Data &amp; Caching
              </h3>
              <ul className="text-gray-300 space-y-3 font-semibold list-none p-0 m-0">
                <li>
                  <i className="fa fa-check-circle text-gray-600 mr-2" /> PostgreSQL &amp; MySQL
                </li>
                <li>
                  <i className="fa fa-check-circle text-gray-600 mr-2" /> MongoDB &amp; ChromaDB
                </li>
                <li>
                  <i className="fa fa-check-circle text-gray-600 mr-2" /> Redis Caching
                </li>
              </ul>
            </div>

            <div className="glass-panel p-8" data-aos="flip-left" data-aos-delay="400">
              <h3 className="text-xl font-bold text-[#00b894] mb-4 border-b border-gray-700 pb-2">
                <i className="fa fa-wrench mr-2" /> AI &amp; Tools
              </h3>
              <ul className="text-gray-300 space-y-3 font-semibold list-none p-0 m-0">
                <li>
                  <i className="fa fa-check-circle text-gray-600 mr-2" /> Gemini API &amp; Groq AI
                </li>
                <li>
                  <i className="fa fa-check-circle text-gray-600 mr-2" /> RAG &amp; GitHub Webhooks
                </li>
                <li>
                  <i className="fa fa-check-circle text-gray-600 mr-2" /> Git, Maven &amp; React.js
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED PROJECTS FROM DATABASE */}
      {featuredProjects.length > 0 && (
        <section className="py-20 px-5 bg-[#050505]">
          <div className="container mx-auto max-w-7xl">
            <div className="text-center mb-14" data-aos="fade-down">
              <h2 className="text-4xl md:text-5xl font-black mb-4">
                Featured <span className="text-[#00b894]">Projects</span>
              </h2>
              <p className="text-gray-500">
                Production-grade backend, AI architectures &amp; live agency platforms.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredProjects.slice(0, 3).map((project, idx) => (
                <div
                  key={project.id}
                  className="project-card flex flex-col h-full group"
                  data-aos="fade-up"
                  data-aos-delay={(idx + 1) * 100}
                >
                  <div className="img-container relative h-52 bg-gray-900 w-full overflow-hidden flex items-center justify-center">
                    {project.imageUrl ? (
                      <img
                        src={project.imageUrl}
                        alt={project.title}
                        className="w-full h-full object-cover img-zoom"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#004d40]/40 to-[#080808]">
                        <i className="fa fa-code text-4xl text-[#00b894]" />
                      </div>
                    )}
                    <div className="absolute top-4 left-4 px-3 py-1 bg-[#00b894] text-black text-[11px] font-bold rounded-full font-mono uppercase">
                      ★ Featured
                    </div>
                  </div>

                  <div className="p-6 flex-grow flex flex-col text-left">
                    <h3 className="text-xl font-bold text-white group-hover:text-[#00b894] transition-colors mb-3">
                      {project.title}
                    </h3>
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {project.technologies.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-0.5 text-[11px] font-bold text-[#00b894] bg-[#00b894]/10 border border-[#00b894]/30 rounded font-mono uppercase"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <p className="text-gray-400 text-sm leading-relaxed flex-grow mb-5 line-clamp-4">
                      {project.description}
                    </p>
                    <div className="mt-auto flex gap-3">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 text-center border-2 border-gray-600 hover:border-[#00b894] text-white hover:text-[#00b894] font-bold py-2 rounded-lg transition text-sm no-underline"
                        >
                          <i className="fa fa-github mr-1" /> GitHub
                        </a>
                      )}
                      {project.liveDemoUrl && (
                        <a
                          href={project.liveDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 text-center bg-[#00b894] text-black hover:bg-white font-bold py-2 rounded-lg transition text-sm no-underline"
                        >
                          <i className="fa fa-external-link mr-1" /> Live Demo
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center mt-12">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 border border-[#00b894] text-[#00b894] hover:bg-[#00b894] hover:text-black font-bold py-3 px-8 rounded-full transition-all duration-300 no-underline"
              >
                Explore All Projects <i className="fa fa-arrow-right" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* FUTURE PROJECT 3D PHONE SHOWCASE */}
      <section className="py-24 px-5 relative overflow-hidden bg-[#050505]">
        <div className="container mx-auto">
          <h2
            className="text-4xl md:text-5xl font-black mb-12 text-center"
            data-aos="fade-down"
          >
            Future <span className="text-[#00b894]">Project</span>
          </h2>

          <div
            className="glass-panel p-8 md:p-12"
            data-aos="zoom-in"
            data-aos-duration="1200"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <PhoneShowcase3D />

              <div className="text-left">
                <span className="text-sm font-bold bg-[#00b894]/20 text-[#00b894] px-3 py-1 rounded-full uppercase tracking-wider">
                  Upcoming Concept
                </span>
                <h3 className="text-4xl font-bold mt-4 mb-4">CoreMind AI (Local)</h3>
                <p className="text-gray-400 text-lg mb-6 leading-relaxed">
                  A highly secure, locally hosted artificial intelligence system inspired by
                  Jarvis. Designed to automate and control the smart home environment. All data
                  processing and storage happen locally, ensuring absolute privacy, zero
                  third-party tracking, and maximum security.
                </p>
                <div className="flex flex-wrap gap-2 mb-8">
                  <span className="bg-gray-800 text-gray-300 px-3 py-1 rounded-md text-sm font-semibold">
                    Java
                  </span>
                  <span className="bg-gray-800 text-gray-300 px-3 py-1 rounded-md text-sm font-semibold">
                    Spring Boot
                  </span>
                  <span className="bg-gray-800 text-gray-300 px-3 py-1 rounded-md text-sm font-semibold">
                    AI Integration
                  </span>
                  <span className="bg-gray-800 text-gray-300 px-3 py-1 rounded-md text-sm font-semibold">
                    IoT &amp; Security
                  </span>
                </div>
                <div className="flex gap-4">
                  <span className="bg-white/10 text-gray-400 font-bold py-2 px-6 rounded-lg cursor-not-allowed border border-transparent inline-flex items-center">
                    In Development <i className="fa fa-spinner fa-spin ml-2" />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT I DO SECTION */}
      <section className="py-20 px-5 bg-[#080808]">
        <div className="container mx-auto">
          <h2
            className="text-4xl md:text-5xl font-black mb-16 text-center"
            data-aos="fade-down"
          >
            What I <span className="text-[#00b894]">Do</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div
              className="glass-panel p-8 text-center"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              <i className="fa fa-server text-4xl text-[#00b894] mb-4" />
              <h3 className="text-xl font-bold mb-3">Backend Development</h3>
              <p className="text-gray-400 text-sm">
                Building resilient server logic with Java 21, Spring Boot 3.3, and Resilience4j.
              </p>
            </div>
            <div
              className="glass-panel p-8 text-center"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              <i className="fa fa-exchange text-4xl text-[#00b894] mb-4" />
              <h3 className="text-xl font-bold mb-3">REST API &amp; AI Systems</h3>
              <p className="text-gray-400 text-sm">
                Integrating Gemini API, Groq LLaMA 3, RAG, and GitHub Webhooks cleanly.
              </p>
            </div>
            <div
              className="glass-panel p-8 text-center"
              data-aos="fade-up"
              data-aos-delay="300"
            >
              <i className="fa fa-database text-4xl text-[#00b894] mb-4" />
              <h3 className="text-xl font-bold mb-3">Database Architecture</h3>
              <p className="text-gray-400 text-sm">
                Optimizing schemas and caching with PostgreSQL, MySQL, MongoDB, and Redis.
              </p>
            </div>
            <div
              className="glass-panel p-8 text-center"
              data-aos="fade-up"
              data-aos-delay="400"
            >
              <i className="fa fa-shield text-4xl text-[#00b894] mb-4" />
              <h3 className="text-xl font-bold mb-3">Security Integration</h3>
              <p className="text-gray-400 text-sm">
                Implementing Spring Security, OAuth2, JWT filter chains, and HMAC-SHA256 validation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* MY JOURNEY TIMELINE */}
      <section className="py-24 px-5 relative bg-[#050505]">
        <div className="container mx-auto max-w-4xl">
          <h2
            className="text-4xl md:text-5xl font-black mb-16 text-center"
            data-aos="fade-down"
          >
            My <span className="text-[#00b894]">Journey</span>
          </h2>

          <div className="relative">
            <div className="absolute left-[11px] top-0 bottom-0 w-0.5 bg-gray-800" />

            <div className="space-y-12">
              <div
                className="relative flex items-start group"
                data-aos="fade-right"
                data-aos-delay="100"
              >
                <div className="z-10 flex items-center justify-center w-6 h-6 bg-[#00b894] rounded-full ring-4 ring-[#050505] shadow-[0_0_15px_#00b894] mt-1 flex-shrink-0" />
                <div className="ml-10">
                  <h3 className="text-2xl font-bold text-white group-hover:text-[#00b894] transition-colors">
                    3-Year BCA &amp; Core Java (2023 – 2026)
                  </h3>
                  <p className="text-gray-400 mt-2 leading-relaxed">
                    Completed 3-year Bachelor of Computer Applications at University of Rajasthan
                    while mastering OOPs, Data Structures, Algorithms, and Core Java.
                  </p>
                </div>
              </div>

              <div
                className="relative flex items-start group"
                data-aos="fade-right"
                data-aos-delay="200"
              >
                <div className="z-10 flex items-center justify-center w-6 h-6 bg-[#00b894] rounded-full ring-4 ring-[#050505] shadow-[0_0_15px_#00b894] mt-1 flex-shrink-0" />
                <div className="ml-10">
                  <h3 className="text-2xl font-bold text-white group-hover:text-[#00b894] transition-colors">
                    Built AI-Integrated Backend Systems
                  </h3>
                  <p className="text-gray-400 mt-2 leading-relaxed">
                    Engineered CodeReview AI (GitHub webhooks, HMAC-SHA256, Groq LLaMA 3, OAuth2)
                    and TripMind AI (Java 21, Spring Boot 3.3, Redis, Resilience4j, Gemini API).
                  </p>
                </div>
              </div>

              <div
                className="relative flex items-start group"
                data-aos="fade-right"
                data-aos-delay="300"
              >
                <div className="z-10 flex items-center justify-center w-6 h-6 bg-[#00b894] rounded-full ring-4 ring-[#050505] shadow-[0_0_15px_#00b894] mt-1 flex-shrink-0" />
                <div className="ml-10">
                  <h3 className="text-2xl font-bold text-white group-hover:text-[#00b894] transition-colors">
                    Web Development Intern — VRSoft Technologies
                  </h3>
                  <p className="text-gray-400 mt-2 leading-relaxed">
                    Feb 2026 – Jul 2026 (6 Months) in Jaipur. Delivered production web features,
                    followed strict coding standards, debugging, and automated testing.
                  </p>
                </div>
              </div>

              <div
                className="relative flex items-start group"
                data-aos="fade-right"
                data-aos-delay="400"
              >
                <div className="z-10 flex items-center justify-center w-6 h-6 bg-[#00b894] rounded-full ring-4 ring-[#050505] shadow-[0_0_15px_#00b894] mt-1 flex-shrink-0" />
                <div className="ml-10">
                  <h3 className="text-2xl font-bold text-[#00b894] group-hover:text-white transition-colors">
                    RAG Architectures, Cloud &amp; Security
                  </h3>
                  <p className="text-gray-400 mt-2 leading-relaxed">
                    Building resilient microservice patterns, ChromaDB RAG pipelines, and full-stack
                    cloud deployments on Render and Vercel.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS COUNTER */}
      <StatsCounter />

      {/* CODING PHILOSOPHY */}
      <section className="py-24 px-5 relative bg-[#050505]">
        <div className="container mx-auto max-w-5xl text-center">
          <h2 className="text-4xl md:text-5xl font-black mb-12" data-aos="fade-down">
            My Coding <span className="text-[#00b894]">Philosophy</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            <div
              className="glass-panel p-8 border-t-4 border-[#00b894]"
              data-aos="flip-up"
              data-aos-delay="100"
            >
              <i className="fa fa-sitemap text-3xl text-[#00b894] mb-4" />
              <h3 className="text-xl font-bold text-white mb-3">Clean Architecture</h3>
              <p className="text-gray-400 text-sm">
                I organize backend code in strict Controller, Service, and Repository layers for
                maximum maintainability and testability.
              </p>
            </div>

            <div
              className="glass-panel p-8 border-t-4 border-[#00b894]"
              data-aos="flip-up"
              data-aos-delay="200"
            >
              <i className="fa fa-lock text-3xl text-[#00b894] mb-4" />
              <h3 className="text-xl font-bold text-white mb-3">Security First</h3>
              <p className="text-gray-400 text-sm">
                From OAuth2 &amp; JWT filter chains to HMAC-SHA256 webhook verification, securing
                data is always top priority.
              </p>
            </div>

            <div
              className="glass-panel p-8 border-t-4 border-[#00b894]"
              data-aos="flip-up"
              data-aos-delay="300"
            >
              <i className="fa fa-rocket text-3xl text-[#00b894] mb-4" />
              <h3 className="text-xl font-bold text-white mb-3">Built to Scale</h3>
              <p className="text-gray-400 text-sm">
                Combining PostgreSQL indexing, Redis caching, and Resilience4j circuit breakers so
                APIs stay fast under load.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA + QUICK CONTACT */}
      <section className="py-24 px-5 bg-[#080808] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#00b894] rounded-full mix-blend-screen filter blur-[200px] opacity-10" />

        <div className="container mx-auto">
          <div
            className="glass-panel p-10 md:p-16 border border-[#00b894]/30"
            data-aos="zoom-in"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl md:text-5xl font-black mb-4">
                  Let&apos;s Build Something <span className="text-[#00b894]">Amazing.</span>
                </h2>
                <p className="text-gray-400 text-lg mb-8">
                  Looking for a dedicated Java Backend Developer for your next big idea? Let&apos;s
                  connect and discuss how my skills can bring value to your team.
                </p>
                <div className="flex gap-4">
                  <Link
                    href="/contact"
                    className="bg-[#00b894] text-white font-bold py-3 px-8 rounded-full hover:scale-105 transition duration-300 no-underline"
                  >
                    Hire Me
                  </Link>
                </div>
              </div>

              <div className="bg-black/50 p-6 md:p-8 rounded-2xl border border-gray-800">
                <h3 className="text-2xl font-bold mb-6 border-b border-gray-800 pb-2">
                  Quick Contact
                </h3>
                <ul className="space-y-6 list-none p-0 m-0">
                  <li className="flex items-start md:items-center gap-4">
                    <div className="w-12 h-12 bg-gray-900 rounded-full flex justify-center items-center text-[#00b894] flex-shrink-0">
                      <i className="fa fa-envelope" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm text-gray-500">Email</p>
                      <p className="font-bold text-[14px] md:text-base break-all">
                        {profile.email}
                      </p>
                    </div>
                  </li>

                  <li className="flex items-start md:items-center gap-4">
                    <div className="w-12 h-12 bg-gray-900 rounded-full flex justify-center items-center text-[#00b894] flex-shrink-0">
                      <i className="fa fa-map-marker" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm text-gray-500">Location</p>
                      <p className="font-bold text-[14px] md:text-base">{profile.location}</p>
                    </div>
                  </li>
                </ul>
              </div>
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
