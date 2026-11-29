import React from "react";
import { ExternalLink } from "lucide-react";
import { portfolioData } from "../data/portfolioData";

export const CertificationsPage: React.FC = () => {
  const filteredCertifications = portfolioData.certifications.filter(
    (cert) => !cert.title.toLowerCase().includes("best student recognition")
  );

  return (
    <div className="bg-[#0A0A0A] text-white py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-bold tracking-[0.22em] text-[#E11D2A] uppercase">
          MILESTONES & CREDENTIALS
        </p>
        <h1 className="mt-2 font-display-condensed text-5xl sm:text-6xl uppercase">
          CERTIFICATIONS & ACHIEVEMENTS
        </h1>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {filteredCertifications.map((cert) => (
            <div
              key={cert.id}
              className="flex flex-col justify-between border border-white/10 bg-[#121212] p-6"
            >
              <div>
                {cert.imageUrl && (
                  <img
                    src={cert.imageUrl}
                    alt={cert.title}
                    className="mb-4 h-40 w-full object-cover border border-white/10"
                  />
                )}
                <span className="text-[11px] font-bold tracking-[0.16em] text-[#E11D2A] uppercase">
                  {cert.category}
                </span>
                <h2 className="mt-2 text-lg font-bold text-white">{cert.title}</h2>
                <p className="mt-1 text-xs text-neutral-400">
                  {cert.issuer} · {cert.date}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-neutral-300">{cert.summary}</p>
              </div>

              {cert.verificationUrl && (
                <a
                  href={cert.verificationUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.14em] text-[#E11D2A] uppercase hover:underline"
                >
                  Verify Credential
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};