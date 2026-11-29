import React from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ExternalLink, Code2 } from "lucide-react";
import { portfolioData } from "../data/portfolioData";

export const ProjectDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = portfolioData.projects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <div className="bg-[#0A0A0A] text-white py-20 text-center">
        <p className="text-lg text-neutral-300">Project not found.</p>
        <Link
          to="/projects"
          className="mt-4 inline-block text-xs font-semibold tracking-[0.16em] text-[#E11D2A] uppercase"
        >
          ← BACK TO PROJECTS
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-[#0A0A0A] text-white py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.15em] text-neutral-400 uppercase hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Projects
        </Link>

        <div className="mt-6">
          <span className="text-xs font-bold tracking-[0.2em] text-[#E11D2A] uppercase">
            {project.category}
          </span>
          <h1 className="mt-2 font-display-condensed text-4xl sm:text-6xl uppercase">
            {project.title}
          </h1>
          <p className="mt-2 text-sm text-neutral-400">{project.subtitle}</p>
        </div>

        <div className="mt-8 h-72 sm:h-96 overflow-hidden border border-white/10 bg-[#121212]">
          <img
            src={project.thumbnail}
            alt={project.title}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {project.metrics.map((metric) => (
            <div key={metric.label} className="border border-white/10 bg-[#121212] p-5">
              <div className="font-display-condensed text-3xl text-[#E11D2A]">{metric.value}</div>
              <div className="mt-1 text-xs tracking-[0.14em] text-neutral-400 uppercase">
                {metric.label}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 space-y-6">
          {[
            { title: "PROJECT OVERVIEW", body: project.overview },
            { title: "PROBLEM STATEMENT", body: project.problemStatement },
            { title: "OBJECTIVE", body: project.objective },
            { title: "TECHNICAL APPROACH", body: project.technicalApproach },
            { title: "MY CONTRIBUTION", body: project.contribution },
            { title: "CHALLENGES FACED", body: project.challenges },
          ].map((section) => (
            <div key={section.title} className="border border-white/10 bg-[#121212] p-6">
              <h2 className="text-xs font-bold tracking-[0.18em] text-[#E11D2A] uppercase">
                {section.title}
              </h2>
              <p className="mt-2.5 whitespace-pre-line text-sm leading-relaxed text-neutral-300">
                {section.body}
              </p>
            </div>
          ))}

          <div className="border border-white/10 bg-[#121212] p-6">
            <h2 className="text-xs font-bold tracking-[0.18em] text-[#E11D2A] uppercase">
              INNOVATION & NOVELTY
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-neutral-300">
              {project.innovation.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </div>

          <div className="border border-white/10 bg-[#121212] p-6">
            <h2 className="text-xs font-bold tracking-[0.18em] text-[#E11D2A] uppercase">
              FUTURE ENHANCEMENTS
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-neutral-300">
              {project.futureImprovements.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </div>

          <div className="border border-white/10 bg-[#121212] p-6">
            <h2 className="text-xs font-bold tracking-[0.18em] text-[#E11D2A] uppercase">
              TOOLS & TECHNOLOGIES
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.technologies.map((tool) => (
                <span
                  key={tool}
                  className="border border-white/15 bg-black/50 px-3 py-1 text-xs text-neutral-200"
                >
                  {tool}
                </span>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-4">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-[#C81D25] px-4 py-2 text-xs font-semibold tracking-[0.14em] text-white uppercase hover:bg-[#a8161d]"
              >
                <Code2 className="h-4 w-4" />
                GitHub Repository
              </a>
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 border border-white/20 px-4 py-2 text-xs font-semibold tracking-[0.14em] text-white uppercase hover:border-white"
                >
                  <ExternalLink className="h-4 w-4" />
                  Live Demo / Model
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};