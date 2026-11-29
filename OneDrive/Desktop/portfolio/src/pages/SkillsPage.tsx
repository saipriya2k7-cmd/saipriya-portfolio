import React from "react";
import { motion, type Variants } from "framer-motion";
import { portfolioData } from "../data/portfolioData";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
};

type GroupKey =
  | "programming"
  | "frameworks"
  | "web"
  | "databases"
  | "tools"
  | "aiml"
  | "learning";

const GroupBadgeIcon: React.FC<{ kind: GroupKey }> = ({ kind }) => {
  switch (kind) {
    case "programming":
      return (
        <svg
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4"
          aria-hidden="true"
        >
          <path d="M7 6L3 10l4 4" />
          <path d="M13 6l4 4-4 4" />
          <path d="M11.5 4.5l-3 11" />
        </svg>
      );
    case "frameworks":
      return (
        <svg
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4"
          aria-hidden="true"
        >
          <rect x="3" y="3" width="6" height="6" rx="1.5" />
          <rect x="11" y="3" width="6" height="6" rx="1.5" />
          <rect x="3" y="11" width="6" height="6" rx="1.5" />
          <rect x="11" y="11" width="6" height="6" rx="1.5" />
        </svg>
      );
    case "web":
      return (
        <svg
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4"
          aria-hidden="true"
        >
          <circle cx="10" cy="10" r="7" />
          <path d="M3 10h14" />
          <path d="M10 3a11 11 0 0 1 0 14" />
          <path d="M10 3a11 11 0 0 0 0 14" />
        </svg>
      );
    case "databases":
      return (
        <svg
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4"
          aria-hidden="true"
        >
          <ellipse cx="10" cy="5" rx="6" ry="2.5" />
          <path d="M4 5v5c0 1.38 2.69 2.5 6 2.5s6-1.12 6-2.5V5" />
          <path d="M4 10v5c0 1.38 2.69 2.5 6 2.5s6-1.12 6-2.5v-5" />
        </svg>
      );
    case "tools":
      return (
        <svg
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4"
          aria-hidden="true"
        >
          <path d="M14.5 3.5a3.5 3.5 0 0 0-3.2 4.9L5.5 14.2a1.7 1.7 0 0 0 2.4 2.4l5.8-5.8a3.5 3.5 0 0 0 4.9-3.2l-2.1 2.1-2.1-2.1 2.1-2.1z" />
        </svg>
      );
    case "aiml":
      return (
        <svg
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4"
          aria-hidden="true"
        >
          <rect x="5.5" y="5.5" width="9" height="9" rx="2" />
          <path d="M8 2v3.5M12 2v3.5M8 14.5V18M12 14.5V18M2 8h3.5M2 12h3.5M14.5 8H18M14.5 12H18" />
        </svg>
      );
    case "learning":
      return (
        <svg
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4"
          aria-hidden="true"
        >
          <path d="M10 3l1.8 4.2L16 9l-4.2 1.8L10 15l-1.8-4.2L4 9l4.2-1.8L10 3z" />
        </svg>
      );
  }
};

const skillPillClass =
  "relative inline-flex items-center rounded-full bg-[#131313] px-3.5 py-1.5 text-xs font-medium text-neutral-200 border border-white/10 shadow-[0_0_14px_rgba(225,29,42,0.14)] hover:border-[#E11D2A]/70 hover:text-white hover:shadow-[0_0_18px_rgba(225,29,42,0.34)] transition-all duration-200 before:pointer-events-none before:absolute before:inset-x-2.5 before:top-0 before:h-[1px] before:bg-gradient-to-r before:from-transparent before:via-[#E11D2A]/80 before:to-transparent after:pointer-events-none after:absolute after:inset-x-2.5 after:bottom-0 after:h-[1px] after:bg-gradient-to-r after:from-transparent after:via-[#E11D2A]/80 after:to-transparent";

export const SkillsPage: React.FC = () => {
  const { skills } = portfolioData;

  const groups: {
    title: string;
    subtitle: string;
    kind: GroupKey;
    items: string[];
  }[] = [
    {
      title: "PROGRAMMING LANGUAGES",
      subtitle: "Core syntax, logic & problem solving",
      kind: "programming",
      items: skills.programmingLanguages,
    },
    {
      title: "FRAMEWORKS & LIBRARIES",
      subtitle: "UI components & backend APIs",
      kind: "frameworks",
      items: skills.frameworksLibraries,
    },
    {
      title: "WEB DEVELOPMENT",
      subtitle: "Responsive interfaces & client architecture",
      kind: "web",
      items: skills.webTechnologies,
    },
    {
      title: "DATABASES",
      subtitle: "Structured & cloud data persistence",
      kind: "databases",
      items: skills.databases,
    },
    {
      title: "BACKEND & DEVELOPMENT CONCEPTS",
      subtitle: "Workflows, APIs & tooling",
      kind: "tools",
      items: skills.devTools,
    },
    {
      title: "AI / ML TECHNOLOGIES",
      subtitle: "Models & applied AI(currently learing)",
      kind: "aiml",
      items: skills.aimlTechnologies,
    },
    {
      title: "CURRENTLY LEARNING",
      subtitle: "Active exploration & growth areas",
      kind: "learning",
      items: skills.currentlyLearning,
    },
  ];

  const primaryBranches = groups.slice(0, 6);
  const learningBranch = groups[6];

  return (
    <motion.div
      className="bg-[#0A0A0A] text-white py-14 md:py-20"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div variants={cardVariants} className="max-w-3xl">
          <p className="text-xs font-bold tracking-[0.24em] text-[#E11D2A] uppercase">
            TECHNICAL CAPABILITIES
          </p>
          <h1 className="mt-2 font-display-condensed text-5xl sm:text-6xl uppercase tracking-tight">
            SKILL TREE
          </h1>
          <p className="mt-3 text-sm sm:text-base text-neutral-400">
            A structured stack spanning programming fundamentals, full-stack web engineering, and applied AI/ML.
          </p>
        </motion.div>

        {/* Flowchart Root & Branches */}
        <div className="mt-12 flex flex-col items-center">
          {/* Root Node with Glowing Pill Framing */}
          <motion.div
            variants={cardVariants}
            className="relative rounded-full border border-[#E11D2A]/75 bg-gradient-to-b from-[#1E090C] to-[#111111] px-10 py-4 text-center shadow-[0_0_28px_rgba(225,29,42,0.32),inset_0_0_14px_rgba(225,29,42,0.18)]"
          >
            <p className="font-display-condensed text-2xl sm:text-3xl tracking-wide text-white uppercase">
              SKILL TREE
            </p>
          </motion.div>

          {/* Stem Down From Root */}
          <div aria-hidden="true" className="h-8 w-px bg-white/20" />

          {/* Horizontal Connector Bar Across Desktop Columns */}
          <div
            aria-hidden="true"
            className="hidden lg:block h-px w-[66.666%] bg-white/20"
          />

          {/* Primary 6 Skill Branches */}
          <motion.div
            className="grid w-full grid-cols-1 gap-x-6 gap-y-8 md:grid-cols-2 lg:grid-cols-3"
            variants={containerVariants}
          >
            {primaryBranches.map((group, idx) => (
              <div key={group.title} className="flex flex-col items-center">
                {/* Vertical Connector Into Branch Card */}
                <div aria-hidden="true" className="h-6 w-px bg-white/20" />

                <motion.div
                  variants={cardVariants}
                  className="group relative w-full flex-1 rounded-2xl border border-white/10 bg-gradient-to-b from-[#141414] to-[#0E0E0E] p-6 hover:border-[#C81D25]/60 transition-all duration-300"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#19080A] border border-[#E11D2A]/50 text-[#E11D2A] shadow-[0_0_16px_rgba(225,29,42,0.25)]">
                        <GroupBadgeIcon kind={group.kind} />
                      </span>
                      <div>
                        <h2 className="text-xs font-bold tracking-[0.16em] text-white uppercase">
                          {group.title}
                        </h2>
                        <p className="text-[11px] text-neutral-400 mt-0.5">
                          {group.subtitle}
                        </p>
                      </div>
                    </div>
                    <span className="font-mono text-xs text-neutral-500">
                      0{idx + 1}
                    </span>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span key={item} className={skillPillClass}>
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </div>
            ))}
          </motion.div>

          {/* Connector Down to CURRENTLY LEARNING */}
          <div aria-hidden="true" className="h-8 w-px bg-white/20" />

          {learningBranch && (
            <motion.div
              variants={cardVariants}
              className="group relative w-full max-w-2xl rounded-2xl border border-white/10 bg-gradient-to-b from-[#141414] to-[#0E0E0E] p-6 hover:border-[#C81D25]/60 transition-all duration-300"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#19080A] border border-[#E11D2A]/50 text-[#E11D2A] shadow-[0_0_16px_rgba(225,29,42,0.25)]">
                    <GroupBadgeIcon kind={learningBranch.kind} />
                  </span>
                  <div>
                    <h2 className="text-xs font-bold tracking-[0.16em] text-white uppercase">
                      {learningBranch.title}
                    </h2>
                    <p className="text-[11px] text-neutral-400 mt-0.5">
                      {learningBranch.subtitle}
                    </p>
                  </div>
                </div>
                <span className="font-mono text-xs text-neutral-500">07</span>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {learningBranch.items.map((item) => (
                  <span key={item} className={skillPillClass}>
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  );
};