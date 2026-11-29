import React, { useState } from "react";
import { motion, type Variants } from "framer-motion";

interface ContactItem {
  id: string;
  label: string;
  href?: string;
  icon: React.ReactNode;
}

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.07,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
  },
};

const MailLogo: React.FC = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-4 w-4 shrink-0 text-[#E11D2A]"
    aria-hidden="true"
  >
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

const LinkedInLogo: React.FC = () => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className="h-4 w-4 shrink-0 text-[#E11D2A]"
    aria-hidden="true"
  >
    <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19ZM8.34 17.34V10.67H6.12V17.34H8.34ZM7.23 9.75C8.01 9.75 8.5 9.23 8.5 8.58C8.48 7.91 8.01 7.41 7.25 7.41C6.48 7.41 5.98 7.91 5.98 8.58C5.98 9.23 6.46 9.75 7.21 9.75H7.23ZM18.08 17.34V13.56C18.08 11.53 17 10.59 15.56 10.59C14.4 10.59 13.88 11.23 13.59 11.68V10.67H11.37C11.4 11.15 11.37 17.34 11.37 17.34H13.59V13.62C13.59 13.42 13.6 13.22 13.66 13.08C13.82 12.68 14.19 12.27 14.81 12.27C15.62 12.27 15.91 12.88 15.91 13.78V17.34H18.08Z" />
  </svg>
);

const GitHubLogo: React.FC = () => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className="h-4 w-4 shrink-0 text-[#E11D2A]"
    aria-hidden="true"
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
    />
  </svg>
);

const HuggingFaceLogo: React.FC = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    className="h-4 w-4 shrink-0 text-[#E11D2A]"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.8" />
    <circle cx="8.7" cy="10.2" r="1.2" fill="currentColor" />
    <circle cx="15.3" cy="10.2" r="1.2" fill="currentColor" />
    <path
      d="M7.6 13.8c1.1 1.8 2.6 2.6 4.4 2.6s3.3-.8 4.4-2.6"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
    <path
      d="M6.2 12.5c-1.1 0-1.9.7-1.9 1.6 0 .8.6 1.4 1.4 1.5M17.8 12.5c1.1 0 1.9.7 1.9 1.6 0 .8-.6 1.4-1.4 1.5"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
  </svg>
);

const VercelLogo: React.FC = () => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className="h-4 w-4 shrink-0 text-[#E11D2A]"
    aria-hidden="true"
  >
    <path d="M12 4L21.5 20H2.5L12 4Z" />
  </svg>
);

const PinLogo: React.FC = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-4 w-4 shrink-0 text-[#E11D2A]"
    aria-hidden="true"
  >
    <path d="M12 21s-6.5-5.35-6.5-11.2A6.5 6.5 0 0 1 12 3.3a6.5 6.5 0 0 1 6.5 6.5C18.5 15.65 12 21 12 21Z" />
    <circle cx="12" cy="9.8" r="2.2" />
  </svg>
);

const contactItems: ContactItem[] = [
  {
    id: "personal-email",
    label: "saipriya2k7@gmail.com",
    href: "mailto:saipriya2k7@gmail.com",
    icon: <MailLogo />,
  },
  {
    id: "college-email",
    label: "4mu25ai034@mysururoyal.org",
    href: "mailto:4mu25ai034@mysururoyal.org",
    icon: <MailLogo />,
  },
  {
    id: "linkedin",
    label: "LinkedIn Profile",
    href: "https://www.linkedin.com/in/saipriya-vasu-4b531a442/",
    icon: <LinkedInLogo />,
  },
  {
    id: "github",
    label: "GitHub Profile",
    href: "https://github.com/saipriya2k7-cmd",
    icon: <GitHubLogo />,
  },
  {
    id: "huggingface",
    label: "Hugging Face Profile",
    href: "https://huggingface.co/saipriya2k7",
    icon: <HuggingFaceLogo />,
  },
  {
    id: "vercel",
    label: "Vercel Profile",
    href: "https://vercel.com/saipriya7",
    icon: <VercelLogo />,
  },
  {
    id: "location",
    label: "Mysuru, Karnataka, India",
    icon: <PinLogo />,
  },
];

export const ContactPage: React.FC = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <motion.div
      className="min-h-screen bg-[#0A0A0A] text-white py-14 md:py-20"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div variants={itemVariants} className="mb-10">
          <p className="text-xs font-bold tracking-[0.24em] text-[#E11D2A] uppercase">
            GET IN TOUCH
          </p>
          <h1 className="mt-2 font-display-condensed text-5xl sm:text-6xl uppercase tracking-tight">
            CONTACT
          </h1>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column: Direct Links & Profiles */}
          <motion.div
            className="lg:col-span-6 space-y-3.5"
            variants={containerVariants}
          >
            {contactItems.map((item) => {
              const rowClass =
                "flex items-center gap-3.5 rounded-xl border border-white/10 bg-[#121212] px-5 py-4 text-sm font-medium text-neutral-200 hover:border-[#E11D2A]/70 hover:text-white transition-colors";

              if (item.href) {
                return (
                  <motion.a
                    key={item.id}
                    variants={itemVariants}
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                    className={rowClass}
                  >
                    {item.icon}
                    <span>{item.label}</span>
                  </motion.a>
                );
              }

              return (
                <motion.div
                  key={item.id}
                  variants={itemVariants}
                  className={rowClass}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Right Column: Message Form */}
          <motion.div
            variants={itemVariants}
            className="lg:col-span-6 rounded-2xl border border-white/10 bg-[#121212] p-6 sm:p-8 h-fit"
          >
            <h2 className="text-xs font-bold tracking-[0.2em] text-[#E11D2A] uppercase">
              SEND A MESSAGE
            </h2>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-[11px] font-bold tracking-[0.16em] text-neutral-400 uppercase"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => {
                    setSubmitted(false);
                    setName(e.target.value);
                  }}
                  placeholder="Enter your name"
                  className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#0A0A0A] px-4 py-2.5 text-sm text-white placeholder-neutral-500 focus:border-[#E11D2A] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-[11px] font-bold tracking-[0.16em] text-neutral-400 uppercase"
                >
                  Your Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setSubmitted(false);
                    setEmail(e.target.value);
                  }}
                  placeholder="you@example.com"
                  className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#0A0A0A] px-4 py-2.5 text-sm text-white placeholder-neutral-500 focus:border-[#E11D2A] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-[11px] font-bold tracking-[0.16em] text-neutral-400 uppercase"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => {
                    setSubmitted(false);
                    setMessage(e.target.value);
                  }}
                  placeholder="Write your message..."
                  className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#0A0A0A] px-4 py-2.5 text-sm text-white placeholder-neutral-500 focus:border-[#E11D2A] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="rounded-lg bg-[#C81D25] px-6 py-2.5 text-xs font-semibold tracking-[0.16em] text-white uppercase hover:bg-[#a8161d] transition-colors"
              >
                Send Message
              </button>

              {submitted && (
                <p className="text-xs font-medium text-[#ff6b74]">
                  Message ready—thank you for reaching out.
                </p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};