import React from "react";
import { motion, type Variants } from "framer-motion";
import { GraduationCap, BookOpen, Award } from "lucide-react";
import { portfolioData } from "../data/portfolioData";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

export const EducationPage: React.FC = () => {
  const { education } = portfolioData;

  const filteredAchievements = education.academicAchievements.filter(
    (ach) =>
      ach.trim() !==
      "Best Student Recognition: Recognised as the Best Student for academic and overall performance."
  );

  return (
    <motion.div
      className="bg-[#0A0A0A] text-white py-14 md:py-20"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div variants={itemVariants}>
          <p className="text-xs font-bold tracking-[0.24em] text-[#E11D2A] uppercase">
            ACADEMIC BACKGROUND
          </p>
          <h1 className="mt-2 font-display-condensed text-5xl sm:text-6xl uppercase tracking-tight">
            EDUCATION 
          </h1>
        </motion.div>

        <div className="relative mt-10 pl-6 sm:pl-10 border-l-2 border-[#C81D25]/50 space-y-8">
          <motion.div
            variants={itemVariants}
            className="relative rounded-2xl border border-white/10 bg-gradient-to-b from-[#141414] to-[#0E0E0E] p-6 sm:p-8"
          >
            <span
              aria-hidden="true"
              className="absolute -left-[33px] sm:-left-[49px] top-8 flex h-4 w-4 items-center justify-center rounded-full bg-[#E11D2A] ring-4 ring-[#0A0A0A]"
            />

            <div className="flex flex-col gap-4 border-b border-white/10 pb-6 md:flex-row md:items-center md:justify-between">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#C81D25]/15 border border-[#C81D25]/35 text-[#E11D2A]">
                  <GraduationCap className="h-6 w-6" />
                </div>
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold text-white">
                    {education.degreeAndBranch}
                  </h2>
                  <p className="mt-1 text-sm font-medium text-[#E11D2A]">
                    {education.collegeName}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-full border border-white/15 bg-black/50 px-3.5 py-1 text-xs font-semibold tracking-wider text-neutral-200 uppercase">
                  {education.currentYearOrSem}
                </span>
                <span className="rounded-full border border-[#C81D25]/40 bg-[#C81D25]/15 px-3.5 py-1 text-xs font-semibold tracking-wider text-[#E11D2A] uppercase">
                  Class of {education.expectedGraduation}
                </span>
              </div>
            </div>

            <div className="mt-5 inline-flex items-center gap-2 rounded-lg border border-white/10 bg-black/40 px-4 py-2 text-sm font-semibold text-neutral-100">
              <span className="h-2 w-2 rounded-full bg-[#E11D2A]" />
              <span>{education.cgpaOrScore}</span>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-12">
              <motion.div
                variants={itemVariants}
                className="md:col-span-5 rounded-xl border border-white/10 bg-black/35 p-6"
              >
                <div className="flex items-center gap-2 text-xs font-bold tracking-[0.18em] text-[#E11D2A] uppercase">
                  <BookOpen className="h-4 w-4" />
                  <h3>RELEVANT COURSEWORK</h3>
                </div>
                <ul className="mt-4 space-y-2.5 text-sm text-neutral-300">
                  {education.relevantCoursework.map((course) => (
                    <li key={course} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E11D2A]" />
                      <span>{course}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              <motion.div
                variants={itemVariants}
                className="md:col-span-7 rounded-xl border border-white/10 bg-black/35 p-6"
              >
                <div className="flex items-center gap-2 text-xs font-bold tracking-[0.18em] text-[#E11D2A] uppercase">
                  <Award className="h-4 w-4" />
                  <h3>ACADEMIC & TECHNICAL ACHIEVEMENTS</h3>
                </div>
                <ul className="mt-4 space-y-3 text-sm text-neutral-300">
                  {filteredAchievements.map((ach) => (
                    <li key={ach} className="flex items-start gap-2.5 leading-relaxed">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E11D2A]" />
                      <span>{ach}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};