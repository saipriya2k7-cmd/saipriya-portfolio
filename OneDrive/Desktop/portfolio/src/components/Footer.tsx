import React from "react";
import { Link } from "react-router-dom";
import { portfolioData } from "../data/portfolioData";

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-white/10 bg-[#0A0A0A] py-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] text-white uppercase">
            {portfolioData.name}
          </p>
          <p className="mt-1 text-xs text-neutral-400">{portfolioData.titleRole}</p>
        </div>

        <div className="flex flex-wrap gap-5 text-[11px] tracking-[0.15em] text-neutral-400 uppercase">
          <Link to="/about" className="hover:text-white transition-colors">
            About
          </Link>
          <Link to="/projects" className="hover:text-white transition-colors">
            Projects
          </Link>
          <Link to="/skills" className="hover:text-white transition-colors">
            Skills
          </Link>
          <Link to="/education" className="hover:text-white transition-colors">
            Education
          </Link>
          <Link to="/resume" className="hover:text-white transition-colors">
            Resume
          </Link>
          <Link to="/contact" className="hover:text-white transition-colors">
            Contact
          </Link>
        </div>

        <p className="text-xs text-neutral-500">
          © {new Date().getFullYear()} {portfolioData.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
};