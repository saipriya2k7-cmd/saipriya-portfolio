import React from "react";
import { Link } from "react-router-dom";
import { motion, type Variants } from "framer-motion";
import { ArrowRight } from "lucide-react";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemVariants: Variants = {
  hidden: { y: 18, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
};

const heroStats = [
  { value: "9.56", label: "FIRST YEAR CGPA" },
  { value: "2029", label: "GRADUATING YEAR" },
  { value: "AI/ML", label: "CORE SPECIALIZATION" },
];

export const HomePage: React.FC = () => {
  return (
    <motion.div
      className="bg-[#0A0A0A] text-white overflow-x-clip"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      <section className="relative min-h-[580px] lg:min-h-[650px] pt-6 sm:pt-8 overflow-hidden crimson-vignette flex items-end">
        {/* Edge-to-Edge PORTFOLIO Typography (Never Clipped, Preserves Space Below Navbar) */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-x-0 top-5 sm:top-7 flex justify-center z-0 px-1 sm:px-2"
          style={{
            WebkitMaskImage:
              "linear-gradient(to bottom, black 50%, rgba(0,0,0,0.55) 82%, transparent 100%)",
            maskImage:
              "linear-gradient(to bottom, black 50%, rgba(0,0,0,0.55) 82%, transparent 100%)",
          }}
        >
          <motion.span
            className="font-display-condensed w-full py-2 text-center text-[25.5vw] leading-[0.88] tracking-[-0.015em] text-[#8F1218]/80 uppercase whitespace-nowrap"
            initial={{ opacity: 0, y: -26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            PORTFOLIO
          </motion.span>
        </div>

        {/* Centered Photo Animating Smoothly From Bottom to Top */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center z-[5]">
          <motion.div
            className="relative w-full max-w-[360px] sm:max-w-[420px] lg:max-w-[460px] aspect-[3/4] flex items-end justify-center"
            initial={{ y: 120, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/85 to-transparent z-10"
            />
            <img
              src="./saipriya-sticker.png"
              alt="Saipriya V"
              className="h-full w-full object-contain object-bottom mix-blend-lighten select-none"
              style={{
                WebkitMaskImage:
                  "linear-gradient(to bottom, black 78%, transparent 100%)",
                maskImage:
                  "linear-gradient(to bottom, black 78%, transparent 100%)",
              }}
            />
          </motion.div>
        </div>

        {/* Symmetrical 3-Column Foreground Layout */}
        <div className="relative z-10 w-full mx-auto max-w-7xl px-4 pt-12 pb-10 sm:px-6 lg:px-8 lg:pt-16 lg:pb-12">
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-3">
            {/* Left Column: Name & Role */}
            <motion.div
              className="space-y-4 text-left"
              variants={containerVariants}
            >
              <motion.div variants={itemVariants}>
                <span className="font-script-accent text-3xl sm:text-4xl text-[#E11D2A] block -mb-2">
                  Hello, I&apos;m
                </span>
                <h1 className="font-display-condensed text-6xl sm:text-7xl leading-[0.88] text-white uppercase tracking-tight">
                  SAIPRIYA 
                  <br />
                  VASU
                </h1>
              </motion.div>

              <motion.p
                className="text-xs sm:text-sm font-bold tracking-[0.2em] text-[#E0313B] uppercase"
                variants={itemVariants}
              >
                AI/ML ENGINEER ·
              </motion.p>

              <motion.div
                className="flex flex-wrap items-center gap-3.5 pt-2"
                variants={itemVariants}
              >
                <Link
                  to="/projects"
                  className="group inline-flex items-center gap-2 bg-[#C81D25] px-6 py-3 text-xs font-semibold tracking-[0.16em] text-white uppercase hover:bg-[#a8161d] transition-colors"
                >
                  Explore Projects
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>

                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 border border-white/25 bg-black/50 px-6 py-3 text-xs font-semibold tracking-[0.16em] text-neutral-200 uppercase hover:border-[#C81D25] hover:text-white transition-colors"
                >
                  Contact
                </Link>
              </motion.div>
            </motion.div>

            {/* Center Column: Spacer for Centered Portrait */}
            <div className="hidden lg:block" />

            {/* Right Column: Aligned Stats */}
            <motion.div
              className="flex lg:flex-col justify-between lg:items-end gap-5 lg:text-right"
              variants={itemVariants}
            >
              {heroStats.map((stat) => (
                <div
                  key={stat.label}
                  className="border-l-2 lg:border-l-0 lg:border-r-2 border-[#C81D25] pl-3 lg:pl-0 lg:pr-4"
                >
                  <div className="font-display-condensed text-4xl sm:text-5xl text-[#E11D2A] leading-none">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-[11px] font-semibold tracking-[0.18em] text-neutral-300 uppercase">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>
    </motion.div>
  );
};