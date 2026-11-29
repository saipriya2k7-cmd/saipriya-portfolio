import React, { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { portfolioData } from "../data/portfolioData";

const navLinks = [
  { label: "HOME", to: "/" },
  { label: "ABOUT", to: "/about" },
  { label: "PROJECTS", to: "/projects" },
  { label: "SKILLS", to: "/skills" },
  { label: "EDUCATION", to: "/education" },
  { label: "CERTIFICATIONS", to: "/certifications" },
  { label: "RESUME", to: "/resume" },
  { label: "CONTACT", to: "/contact" },
];

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#0A0A0A]/95 backdrop-blur-md border-b border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link to="/" className="group flex flex-col">
            <span className="font-display-condensed text-xl tracking-wider text-white group-hover:text-[#E11D2A] transition-colors">
              SAIPRIYA.V
            </span>
            <span className="text-[9px] font-semibold tracking-[0.22em] text-[#E11D2A] uppercase">
              {portfolioData.taglineTitle}
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                className={({ isActive }) =>
                  `relative py-1 text-[11px] font-bold tracking-[0.18em] uppercase transition-colors ${
                    isActive
                      ? "text-white after:absolute after:inset-x-0 after:-bottom-1 after:h-0.5 after:bg-[#E11D2A]"
                      : "text-neutral-400 hover:text-white"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center rounded-md p-2 text-neutral-300 hover:bg-white/10 hover:text-white"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-white/10 bg-[#0A0A0A] px-4 py-4 space-y-2">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) =>
                `block py-2 text-xs font-bold tracking-[0.18em] uppercase ${
                  isActive ? "text-[#E11D2A]" : "text-neutral-300 hover:text-white"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  );
};