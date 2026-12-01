"use client";

import { useMemo, useState } from "react";
import type { PublicProject } from "@/lib/portfolio-data";

interface ProjectsShowcaseClientProps {
  projects: PublicProject[];
}

export function ProjectsShowcaseClient({ projects }: ProjectsShowcaseClientProps) {
  const [activeFilter, setActiveFilter] = useState<string>("All");
  const [selectedProject, setSelectedProject] = useState<PublicProject | null>(null);

  const filterTags = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of projects) {
      for (const tech of p.technologies) {
        counts.set(tech, (counts.get(tech) || 0) + 1);
      }
    }
    const topTechs = Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([name]) => name);
    return ["All", "Featured", ...topTechs];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (activeFilter === "All") return projects;
    if (activeFilter === "Featured") return projects.filter((p) => p.featured);
    return projects.filter((p) =>
      p.technologies.some((t) => t.toLowerCase() === activeFilter.toLowerCase())
    );
  }, [projects, activeFilter]);

  return (
    <>
      {projects.length > 0 && (
        <div className="flex flex-wrap justify-center gap-2 mb-10" data-aos="fade-up">
          {filterTags.map((tag) => {
            const active = activeFilter === tag;
            return (
              <button
                key={tag}
                type="button"
                onClick={() => setActiveFilter(tag)}
                className={`px-4 py-1.5 rounded-full text-xs font-mono font-bold transition-all cursor-pointer border ${
                  active
                    ? "bg-[#00b894] text-black border-[#00b894] shadow-[0_0_15px_rgba(0,184,148,0.3)]"
                    : "bg-white/5 text-gray-300 border-white/10 hover:border-[#00b894]/50 hover:text-[#00b894]"
                }`}
              >
                {tag === "Featured" ? "★ Featured" : tag}
              </button>
            );
          })}
        </div>
      )}

      {filteredProjects.length === 0 ? (
        <div className="glass-panel p-12 text-center max-w-xl mx-auto">
          <i className="fa fa-folder-open-o text-4xl text-[#00b894] mb-4" />
          <h3 className="text-2xl font-bold text-white mb-2">No projects found</h3>
          <p className="text-gray-400 text-sm">
            Try switching filters or publish projects from the Admin Panel.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              className="project-card flex flex-col h-full group"
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <div className="img-container relative h-56 bg-gray-900 w-full overflow-hidden flex items-center justify-center">
                {project.imageUrl ? (
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    className="w-full h-full object-cover img-zoom"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#004d40]/40 to-[#080808] text-gray-400">
                    <i className="fa fa-code text-4xl text-[#00b894] mb-2" />
                    <span className="text-xs font-mono uppercase tracking-widest">
                      Backend Architecture
                    </span>
                  </div>
                )}

                {project.featured && (
                  <div className="absolute top-4 left-4 z-20 px-3 py-1 bg-[#00b894] text-black text-[11px] font-bold rounded-full shadow-lg uppercase tracking-wider font-mono">
                    ★ Featured
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  title="Inspect architecture details"
                  className="absolute top-4 right-4 z-20 w-10 h-10 bg-black/70 backdrop-blur-md border border-[#00b894]/50 rounded-full flex items-center justify-center text-white shadow-lg group-hover:bg-[#00b894] group-hover:text-black transition-all duration-300 cursor-pointer"
                >
                  <i className="fa fa-code" />
                </button>
              </div>

              <div className="p-6 relative flex-grow flex flex-col text-left">
                <h4
                  onClick={() => setSelectedProject(project)}
                  className="text-2xl font-bold text-white group-hover:text-[#00b894] transition-colors duration-300 mb-3 cursor-pointer"
                >
                  {project.title}
                </h4>

                <div className="mb-4 flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 text-[11px] font-bold text-[#00b894] bg-[#00b894]/10 border border-[#00b894]/30 rounded inline-block uppercase tracking-wider font-mono shadow-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <p className="text-gray-400 text-[15px] leading-relaxed flex-grow mb-6 line-clamp-3">
                  {project.description}
                </p>

                <div className="mt-auto flex flex-col sm:flex-row gap-3">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 text-center bg-transparent border-2 border-gray-600 hover:border-[#00b894] text-white hover:text-[#00b894] font-bold py-2.5 rounded-lg transition-all duration-300 text-sm no-underline"
                    >
                      <i className="fa fa-github mr-1" /> GitHub
                    </a>
                  )}

                  {project.liveDemoUrl && (
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 text-center bg-[#00b894] text-black hover:bg-white font-bold py-2.5 rounded-lg transition-all duration-300 shadow-[0_0_15px_rgba(0,184,148,0.3)] text-sm no-underline"
                    >
                      <i className="fa fa-external-link mr-1" /> Live Demo
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {selectedProject && (
        <div
          className="fixed inset-0 z-[10000] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="glass-panel max-w-2xl w-full p-6 md:p-8 bg-[#0b0b0b] border border-[#00b894]/40 text-left relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close modal"
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/10 hover:bg-[#00b894] hover:text-black text-white flex items-center justify-center transition cursor-pointer"
            >
              <i className="fa fa-times" />
            </button>

            <span className="text-xs font-mono uppercase tracking-widest text-[#00b894]">
              {selectedProject.featured ? "★ Featured Project" : "Published Project"}
            </span>
            <h3 className="text-2xl md:text-3xl font-black text-white mt-1 mb-4">
              {selectedProject.title}
            </h3>

            {selectedProject.imageUrl && (
              <div className="h-56 w-full rounded-xl overflow-hidden mb-5 border border-white/10">
                <img
                  src={selectedProject.imageUrl}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <div className="flex flex-wrap gap-2 mb-4">
              {selectedProject.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 text-xs font-mono font-bold text-[#00b894] bg-[#00b894]/10 border border-[#00b894]/30 rounded"
                >
                  {tech}
                </span>
              ))}
            </div>

            <p className="text-gray-300 leading-relaxed mb-6">
              {selectedProject.description}
            </p>

            <div className="flex flex-wrap gap-3">
              {selectedProject.githubUrl && (
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-2.5 rounded-lg border-2 border-gray-600 hover:border-[#00b894] text-white hover:text-[#00b894] font-bold text-sm no-underline transition"
                >
                  <i className="fa fa-github mr-2" /> View Source
                </a>
              )}
              {selectedProject.liveDemoUrl && (
                <a
                  href={selectedProject.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-2.5 rounded-lg bg-[#00b894] text-black hover:bg-white font-bold text-sm no-underline transition"
                >
                  <i className="fa fa-external-link mr-2" /> Open Live Demo
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
