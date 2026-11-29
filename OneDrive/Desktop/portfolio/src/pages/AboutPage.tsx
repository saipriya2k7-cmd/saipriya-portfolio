import React from "react";
import { motion, type Variants } from "framer-motion";
import { portfolioData } from "../data/portfolioData";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.08,
    },
  },
};

const leftTextVariants: Variants = {
  hidden: { opacity: 0, x: -24, y: 12 },
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

const rightTextVariants: Variants = {
  hidden: { opacity: 0, x: 24, y: 12 },
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

const centerStickerVariants: Variants = {
  hidden: { opacity: 0, scale: 0.92, y: 18 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

export const AboutPage: React.FC = () => {
  const aboutSticker =
    (portfolioData.stickers && portfolioData.stickers[1]) ||
    portfolioData.portraitUrl;

  const conciseBio = portfolioData.about.paragraphs.slice(0, 2);
  const conciseFocus = portfolioData.about.currentFocus.slice(0, 3);
  const conciseInterests = portfolioData.about.personalInterests.slice(0, 4);

  return (
    <motion.div
      className="bg-[#0A0A0A] text-white py-14 md:py-20 overflow-hidden"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-5">
          {/* Left Surrounding Text */}
          <motion.div
            className="lg:col-span-4 space-y-5 z-10"
            variants={containerVariants}
          >
            <motion.div variants={leftTextVariants}>
              <p className="text-xs font-bold tracking-[0.24em] text-[#E11D2A] uppercase">
                ABOUT ME
              </p>
              <h1 className="mt-1.5 font-display-condensed text-5xl sm:text-6xl uppercase tracking-tight leading-none">
                {portfolioData.taglineTitle}
              </h1>
            </motion.div>

            {conciseBio.map((paragraph, idx) => (
              <motion.p
                key={idx}
                variants={leftTextVariants}
                className="text-sm leading-relaxed text-neutral-300"
              >
                {paragraph}
              </motion.p>
            ))}

            <motion.blockquote
              variants={leftTextVariants}
              className="border-l-2 border-[#C81D25] pl-4 py-1 text-xs italic text-neutral-300"
            >
              “{portfolioData.about.quote}”
            </motion.blockquote>
          </motion.div>

          {/* Center Single Sticker (Crisp Balanced Size) */}
          <motion.div
            className="lg:col-span-4 flex items-center justify-center my-4 lg:my-0"
            variants={centerStickerVariants}
          >
            <div className="relative w-full max-w-[360px] sm:max-w-[410px] lg:max-w-[440px] aspect-square flex items-center justify-center">
              <div className="absolute inset-8 rounded-full bg-gradient-to-tr from-[#C81D25]/30 via-[#8F1218]/15 to-transparent blur-3xl pointer-events-none" />
              <img
                src={aboutSticker}
                alt={portfolioData.name}
                onError={(e) => {
                  e.currentTarget.src = portfolioData.portraitUrl;
                }}
                className="relative w-full h-full object-contain scale-[1.3] sm:scale-[1.38] mix-blend-lighten drop-shadow-[0_14px_30px_rgba(200,29,37,0.3)] select-none pointer-events-none"
              />
            </div>
          </motion.div>

          {/* Right Surrounding Text */}
          <motion.div
            className="lg:col-span-4 space-y-5 z-10"
            variants={containerVariants}
          >
            <motion.div
              variants={rightTextVariants}
              className="rounded-2xl border border-white/10 bg-[#121212]/90 p-5 space-y-3"
            >
              <h2 className="text-xs font-bold tracking-[0.2em] text-[#E11D2A] uppercase">
                Currently Focused On
              </h2>
              <ul className="space-y-2 text-xs sm:text-sm text-neutral-300">
                {conciseFocus.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E11D2A]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              variants={rightTextVariants}
              className="rounded-2xl border border-white/10 bg-[#121212]/90 p-5 space-y-3"
            >
              <h2 className="text-xs font-bold tracking-[0.2em] text-[#E11D2A] uppercase">
                Interests
              </h2>
              <div className="flex flex-wrap gap-2">
                {conciseInterests.map((interest) => (
                  <span
                    key={interest}
                    className="rounded-full border border-white/15 bg-black/50 px-3 py-1 text-xs font-medium text-neutral-200"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};