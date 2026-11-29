export type ProjectCategory =
  | "Machine Learning"
  | "Deep Learning"
  | "Generative AI"
  | "Web Development";

export interface ProjectItem {
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  thumbnail: string;
  shortDescription: string;
  technologies: string[];
  overview: string;
  problemStatement: string;
  objective: string;
  technicalApproach: string;
  innovation: string[];
  contribution: string;
  metrics: { label: string; value: string }[];
  challenges: string;
  futureImprovements: string[];
  githubUrl: string;
  demoUrl?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: "AI/ML Certification" | "Course Completion" | "Workshop" | "Hackathon & Award";
  summary: string;
  imageUrl?: string;
  verificationUrl?: string;
}

export interface PortfolioData {
  name: string;
  greetingScript: string;
  titleRole: string;
  taglineTitle: string;
  taglineSubtitle: string;
  shortBio: string;
  availabilityLabel: string;
  locationLabel: string;
  portraitUrl: string;
  stickers?: string[];
  heroStats: { value: string; label: string }[];
  about: {
    paragraphs: string[];
    educationSummary: string;
    careerGoals: string;
    learningJourney: string;
    currentFocus: string[];
    personalInterests: string[];
    quote: string;
    signature: string;
  };
  skills: {
    programmingLanguages: string[];
    aimlTechnologies: string[];
    frameworksLibraries: string[];
    webTechnologies: string[];
    databases: string[];
    devTools: string[];
    currentlyLearning: string[];
  };
  education: {
    collegeName: string;
    degreeAndBranch: string;
    currentYearOrSem: string;
    expectedGraduation: string;
    cgpaOrScore: string;
    relevantCoursework: string[];
    academicAchievements: string[];
  };
  certifications: CertificationItem[];
  projects: ProjectItem[];
  resume: {
    lastUpdated: string;
    fileUrl: string;
    summary: string;
    highlights: string[];
  };
  contact: {
    email: string;
    secondaryEmail?: string;
    location: string;
    github: string;
    linkedin: string;
    huggingface: string;
    vercel?: string;
    invitationText: string;
  };
}