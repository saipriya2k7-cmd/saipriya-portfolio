import React, { useState } from "react";
import { Link } from "react-router-dom";
import { portfolioData } from "../data/portfolioData";
import type { ProjectCategory } from "../types/portfolio";

const categories: ("All" | ProjectCategory)[] = [
  "All",
  "Machine Learning",
  "Deep Learning",
  "Generative AI",
  "Web Development",
];

const RepoIcon: React.FC<{ className?: string }> = ({ className = "h-3.5 w-3.5" }) => (
  <svg
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M5.5 4.5L2 8l3.5 3.5" />
    <path d="M10.5 4.5L14 8l-3.5 3.5" />
    <path d="M9 3l-2 10" />
  </svg>
);

const OpenIcon: React.FC<{ className?: string }> = ({ className = "h-3.5 w-3.5" }) => (
  <svg
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M9.5 3H13v3.5" />
    <path d="M13 3L7.5 8.5" />
    <path d="M11 9.5V13H3V5h3.5" />
  </svg>
);

export const ProjectsPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<"All" | ProjectCategory>("All");

  const filteredProjects =
    selectedCategory === "All"
      ? portfolioData.projects
      : portfolioData.projects.filter((p) => p.category === selectedCategory);

  return (
    <div className="bg-[#0A0A0A] text-white py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-bold tracking-[0.22em] text-[#E11D2A] uppercase">
          PROJECTS ARCHIVE
        </p>
        <h1 className="mt-2 font-display-condensed text-5xl sm:text-6xl uppercase">
          AI/ML & ENGINEERING PROJECTS
        </h1>

        <div className="mt-8 flex flex-wrap gap-3">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-5 py-2 text-xs font-semibold tracking-[0.14em] uppercase border transition-all duration-200 ${
                  active
                    ? "border-[#E11D2A] bg-[#1c0709] text-white shadow-[0_0_20px_rgba(225,29,42,0.45),inset_0_0_12px_rgba(225,29,42,0.25)]"
                    : "border-white/15 bg-[#121212] text-neutral-300 hover:border-[#E11D2A]/70 hover:text-white hover:shadow-[0_0_14px_rgba(225,29,42,0.22)]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          {filteredProjects.map((project) => (
            <article
              key={project.slug}
              className="flex flex-col justify-between border border-white/10 bg-[#121212] overflow-hidden"
            >
              <div>
                <Link to={`/projects/${project.slug}`} className="block h-56 overflow-hidden">
                  <img
                    src={project.thumbnail}
                    alt={project.title}
                    className="h-full w-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </Link>

                <div className="p-6">
                  <span className="text-[11px] font-bold tracking-[0.16em] text-[#E11D2A] uppercase">
                    {project.index} · {project.category}
                  </span>

                  <Link to={`/projects/${project.slug}`}>
                    <h2 className="mt-2 text-xl font-bold tracking-wide text-white uppercase hover:text-[#E11D2A] transition-colors">
                      {project.title}
                    </h2>
                  </Link>

                  <p className="mt-2 text-sm leading-relaxed text-neutral-300">
                    {project.shortDescription}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="border border-white/10 bg-black/40 px-2.5 py-1 text-[11px] text-neutral-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-6 py-4 bg-black/25">
                <Link
                  to={`/projects/${project.slug}`}
                  className="rounded-full border border-[#E11D2A]/60 bg-[#180709] px-4 py-1.5 text-xs font-semibold tracking-[0.14em] text-[#ff4d58] uppercase shadow-[0_0_16px_rgba(225,29,42,0.28)] hover:border-[#E11D2A] hover:text-white hover:shadow-[0_0_22px_rgba(225,29,42,0.5)] transition-all"
                >
                  CASE STUDY DETAILS →
                </Link>

                <div className="flex items-center gap-3 text-xs text-neutral-200">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="relative inline-flex items-center gap-1.5 rounded-full bg-[#141414] px-4 py-1.5 font-medium text-neutral-200 hover:text-white transition-colors before:pointer-events-none before:absolute before:inset-x-2 before:top-0 before:h-[1.5px] before:bg-gradient-to-r before:from-transparent before:via-[#E11D2A] before:to-transparent after:pointer-events-none after:absolute after:inset-x-2 after:bottom-0 after:h-[1.5px] after:bg-gradient-to-r after:from-transparent after:via-[#E11D2A] after:to-transparent"
                  >
                    <RepoIcon className="h-3.5 w-3.5 text-[#E11D2A]" />
                    GitHub
                  </a>
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="relative inline-flex items-center gap-1.5 rounded-full bg-[#141414] px-4 py-1.5 font-medium text-neutral-200 hover:text-white transition-colors before:pointer-events-none before:absolute before:inset-x-2 before:top-0 before:h-[1.5px] before:bg-gradient-to-r before:from-transparent before:via-[#E11D2A] before:to-transparent after:pointer-events-none after:absolute after:inset-x-2 after:bottom-0 after:h-[1.5px] after:bg-gradient-to-r after:from-transparent after:via-[#E11D2A] after:to-transparent"
                    >
                      <OpenIcon className="h-3.5 w-3.5 text-[#E11D2A]" />
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};