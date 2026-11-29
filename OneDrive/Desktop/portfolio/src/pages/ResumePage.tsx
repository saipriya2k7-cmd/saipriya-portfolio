import React from "react";
import { Download, ExternalLink, Mail, MapPin } from "lucide-react";
import { portfolioData } from "../data/portfolioData";

export const ResumePage: React.FC = () => {
  const { resume, contact, name, titleRole } = portfolioData;

  return (
    <div className="bg-[#0A0A0A] text-white py-14 md:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Top Action Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold tracking-[0.22em] text-[#E11D2A] uppercase">
              CURRICULUM VITAE
            </p>
            <h1 className="mt-2 font-display-condensed text-5xl sm:text-6xl uppercase tracking-tight">
              RESUME
            </h1>
            <p className="mt-1 text-xs text-neutral-400">
              Last Updated: {resume.lastUpdated}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={resume.fileUrl}
              download
              className="inline-flex items-center gap-2 bg-[#C81D25] px-4 py-2.5 text-xs font-semibold tracking-[0.14em] text-white uppercase hover:bg-[#a8161d] transition-colors"
            >
              <Download className="h-4 w-4" />
              Download Resume
            </a>
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 border border-white/20 px-4 py-2.5 text-xs font-semibold tracking-[0.14em] text-white uppercase hover:border-white transition-colors"
            >
              <ExternalLink className="h-4 w-4" />
              LinkedIn Profile
            </a>
          </div>
        </div>

        {/* Resume Card Styled Like Reference */}
        <div className="mt-10 rounded-2xl border border-white/15 bg-[#121212] p-6 sm:p-10 shadow-2xl">
          {/* Centered Circular Face Bubble + Name & Role */}
          <div className="flex flex-col items-center text-center border-b border-white/10 pb-8">
            <div className="h-28 w-28 sm:h-32 sm:w-32 rounded-full border-2 border-[#E11D2A] p-1 bg-[#0A0A0A] shadow-[0_0_24px_rgba(225,29,42,0.3)] overflow-hidden">
              <img
                src="./resume-face.jpg"
                alt={name}
                className="h-full w-full rounded-full object-cover object-[50%_20%]"
              />
            </div>

            <h2 className="mt-5 font-display-condensed text-4xl sm:text-5xl font-bold tracking-wide text-white uppercase">
              {name}
            </h2>
            <p className="mt-1 text-xs sm:text-sm font-bold tracking-[0.2em] text-[#E11D2A] uppercase">
              {titleRole}
            </p>

            {/* Horizontal Contact Strip */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-white/10 pt-5 text-xs text-neutral-300">
              <a
                href={`mailto:${contact.email}`}
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <Mail className="h-3.5 w-3.5 text-[#E11D2A]" />
                <span>{contact.email}</span>
              </a>
              <a
                href={`mailto:${contact.secondaryEmail}`}
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <Mail className="h-3.5 w-3.5 text-[#E11D2A]" />
                <span>{contact.secondaryEmail}</span>
              </a>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#E11D2A]" />
                <span>{contact.location}</span>
              </span>
            </div>
          </div>

          {/* Two-Column Body Matching Reference Layout */}
          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-12">
            <div className="md:col-span-6 md:border-r md:border-white/10 md:pr-8">
              <h3 className="text-xs font-bold tracking-[0.2em] text-[#E11D2A] uppercase">
                SUMMARY
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-neutral-300">
                {resume.summary}
              </p>
            </div>

            <div className="md:col-span-6">
              <h3 className="text-xs font-bold tracking-[0.2em] text-[#E11D2A] uppercase">
                KEY HIGHLIGHTS
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm text-neutral-300">
                {resume.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E11D2A]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};