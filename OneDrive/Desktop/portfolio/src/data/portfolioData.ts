import type { PortfolioData } from "../types/portfolio";

export const portfolioData: PortfolioData = {
  name: "Saipriya.V",
  greetingScript: "Hello, I'm",
  titleRole: "AIML engineer , Code. Learn. Evolve.",
  taglineTitle: "Intelligence Architect",
  taglineSubtitle: "Turning curiosity into intelligent solutions.",
  shortBio:
    "AI/ML engineering student at Mysuru Royal Institute of Technology passionate about exploring artificial intelligence, strengthening foundations in Python, DSA, and machine learning, and building practical solutions that make a difference.",
  availabilityLabel: "OPEN TO AI/ML ROLES & COLLABORATIONS",
  locationLabel: "MYSURU, INDIA",
  portraitUrl: "./saipriya-sticker.png",
  stickers: ["./saipriya-sticker.png", "./sticker_face_2.png"],
  heroStats: [
    { value: "9.56", label: "FIRST YEAR CGPA" },
    { value: "05+", label: "PROJECTS BUILT" },
    { value: "02+", label: "HACKATHON FINALS" },
  ],
  about: {
    paragraphs: [
      "I'm an AI/ML engineering student passionate about exploring the possibilities of artificial intelligence and building technology that makes a difference. I believe every great innovation begins with curiosity, a willingness to learn, and the courage to experiment.",
      "I'm an Artificial Intelligence and Machine Learning engineering student with a growing passion for building intelligent systems and solving real-world problems through technology.",
      "My journey in AI/ML is driven by curiosity and a desire to understand how things work beyond the surface. I'm currently strengthening my foundations in Python, Data Structures and Algorithms, machine learning, and software development while exploring new technologies and working on projects that turn ideas into practical solutions.",
      "My goal is to become an AI/ML Engineer who not only understands intelligent systems but also knows how to design, develop, and apply them meaningfully. I enjoy learning through hands-on projects, collaborating with others, and challenging myself to grow with every experience.",
      "Beyond technology, I have a creative side that finds expression through Bharatanatyam. It has taught me discipline, patience, and the importance of continuous practice — qualities I carry into my engineering journey as well.",
      "I believe in learning consistently, building with purpose, and evolving one project at a time.",
    ],
    educationSummary:
      "Pursuing B.E. in Computer Science (AI & ML) — AIML, 2nd Year at Mysuru Royal Institute of Technology, with a 9.56 CGPA in my first year of engineering.",
    careerGoals:
      "Become an AI/ML Engineer who not only understands intelligent systems but also knows how to design, develop, and apply them meaningfully.",
    learningJourney:
      "Learning consistently, building with purpose, and evolving one project at a time—from Python and DSA fundamentals to practical AI/ML models and full-stack software.",
    currentFocus: [
      "Data Structures and Algorithms (DSA) & LeetCode problem-solving",
      "Advanced Python Programming, Machine Learning & Deep Learning",
      "Full-stack development with React, Django & Django REST Framework",
      "Smart India Hackathon (SIH) & hands-on collaborative projects",
    ],
    personalInterests: [
      "Bharatanatyam — instilling discipline, patience, and continuous practice",
      "Active member of the CODEIS Club at Mysuru Royal Institute of Technology",
      "Hackathons, coding challenges, and building purposeful technology",
    ],
    quote:
      "I believe in learning consistently, building with purpose, and evolving one project at a time.",
    signature: "Saipriya.V",
  },
  skills: {
    programmingLanguages: ["Python", "C", "C++"],
    aimlTechnologies: [
      "Machine Learning Fundamentals",
      "Deep Learning",
      "Generative AI & Gemini API",
      "Optical / NIR Data Analysis",
    ],
    frameworksLibraries: ["React", "Django", "Django REST Framework"],
    webTechnologies: ["HTML", "CSS", "JavaScript", "React"],
    databases: ["PostgreSQL", "Firebase"],
    devTools: [
      "REST API Development",
      "Database Integration",
      "Virtual Environments",
      "Git & GitHub",
      "Google AI Studio",
    ],
    currentlyLearning: [
      "Data Structures and Algorithms (DSA)",
      "Advanced Python Programming",
      "Machine Learning Fundamentals",
      "Deep Learning",
      "Problem-Solving with LeetCode",
      "Git & GitHub",
    ],
  },
  education: {
    collegeName: "Mysuru Royal Institute of Technology",
    degreeAndBranch: "B.E. in Computer Science (AI & ML) — AIML",
    currentYearOrSem: "2nd Year",
    expectedGraduation: "2028",
    cgpaOrScore: "9.56 CGPA (First Year of Engineering)",
    relevantCoursework: [
      "Data Structures and Algorithms",
      "Python Programming",
      "Probability and Statistics",
      "Linear Algebra",
      "Artificial Intelligence",
    ],
    academicAchievements: [
      "Academic Excellence: Achieved a 9.56 CGPA in my first year of engineering.",
      "Best Student Recognition: Recognised as the Best Student for academic and overall performance.",
      "Soft Skills Training: Successfully completed soft skills training, strengthening communication, teamwork and professional development.",
      "Hackathon Experience: Participated in 2+ hackathons and advanced through the final rounds, gaining valuable experience in problem-solving and collaborative development.",
      "Technical Community: Active member of the CODEIS Club at my college, engaging in technical learning and development.",
      "Project Development: Developed 5+ projects across academic and technical domains, applying my knowledge through hands-on implementation.",
      "Smart India Hackathon (SIH): Participating in the Smart India Hackathon, exploring innovative solutions to real-world problems.",
    ],
  },
  certifications: [
    {
      id: "cert-1",
      title: "Best Student Recognition",
      issuer: "Mysuru Royal Institute of Technology",
      date: "First Year",
      category: "Hackathon & Award",
      summary:
        "Recognised as the Best Student for academic excellence (9.56 CGPA) and overall performance.",
    },
    {
      id: "cert-2",
      title: "Soft Skills & Professional Development Training",
      issuer: "Academic Training Program",
      date: "2nd Year",
      category: "Workshop",
      summary:
        "Successfully completed soft skills training, strengthening communication, teamwork, and professional development.",
    },
    {
      id: "cert-3",
      title: "Hackathon Finalist & Smart India Hackathon (SIH)",
      issuer: "Inter-College Hackathons & SIH",
      date: "Active",
      category: "Hackathon & Award",
      summary:
        "Participated in 2+ hackathons, advanced through final rounds, and actively participating in Smart India Hackathon (SIH).",
    },
  ],
  projects: [
    {
      slug: "portable-ai-fruit-quality-scanner",
      index: "01",
      title: "PORTABLE AI FRUIT QUALITY SCANNER",
      subtitle: "OPTICAL / NIR SENSING & LIGHTWEIGHT ML",
      category: "Machine Learning",
      thumbnail:
        "https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=1000&q=80",
      shortDescription:
        "Non-destructive portable AI fruit quality scanner estimating ripeness, sweetness (Brix), and hidden defects using optical/NIR sensing.",
      technologies: ["Python", "Machine Learning", "Optical / NIR Sensing", "Web App"],
      overview:
        "A portable, AI-based fruit quality scanning system that uses optical or near-infrared (NIR) sensing to estimate internal fruit quality—including ripeness, sweetness (Brix), and hidden defects—without cutting or damaging the fruit.",
      problemStatement:
        "Develop a portable, AI-based fruit quality scanning device that uses optical or near-infrared (NIR) sensing to estimate the internal quality of fruits, including ripeness, sweetness (Brix), and hidden defects, without cutting or damaging the fruit. The system aims to provide a quick, affordable, and non-destructive method for checking fruit quality.",
      objective:
        "Provide a quick, affordable, and non-destructive method to estimate sweetness (Brix), ripeness level, and hidden internal defects on-device.",
      technicalApproach:
        "1. Image and Sensor Data Collection: Capture fruit surface images using a smartphone camera and collect additional NIR data using a suitable optical sensor.\n2. Data Preprocessing: Clean and process raw optical and spectral data to remove noise and improve accuracy.\n3. AI Model Development: Train lightweight machine learning models using open-source fruit datasets to identify ripeness, sweetness, and possible internal defects.\n4. Quality Prediction: Use optical patterns, spectral information, and AI models to estimate fruit quality without cutting the fruit.\n5. User Interface: Develop a simple application that displays instant Brix estimation, ripeness level, and defect alerts.",
      innovation: [
        "Non-destructive testing: Checks fruit quality without cutting or damaging the fruit.",
        "Portable and affordable: Uses a smartphone camera with a compact NIR sensing attachment instead of expensive laboratory equipment.",
        "AI-powered quality detection: Combines optical sensing and neural networks to estimate internal fruit quality.",
        "Internal defect detection: Aims to identify hidden defects that ordinary mobile camera applications may miss.",
        "On-device processing: Uses lightweight AI models to provide quick results directly on the device.",
        "Multi-parameter analysis: Estimates sweetness, ripeness, and internal quality through a single portable system.",
      ],
      contribution:
        "Designed the end-to-end sensing-to-prediction workflow, noise preprocessing approach, lightweight ML pipeline, and web UI.",
      metrics: [
        { label: "Testing Method", value: "Non-Destructive" },
        { label: "Parameters", value: "Brix + Ripeness" },
        { label: "Inference", value: "On-Device AI" },
      ],
      challenges:
        "Filtering noise from raw optical and spectral signals while identifying subtle hidden defects without physical sampling.",
      futureImprovements: [
        "Integration of advanced NIR sensors for improved quality estimation.",
        "Development of a mobile application for real-time fruit scanning.",
        "Expansion to support multiple fruit varieties.",
        "Improved AI models for accurate internal defect detection.",
        "Cloud and IoT integration for large-scale quality monitoring.",
        "Automated fruit grading and sorting for industrial applications.",
      ],
      githubUrl: "https://github.com/saipriya2k7-cmd",
      demoUrl: "https://frutie-pie-nine.vercel.app",
    },
    {
      slug: "mausam-weather",
      index: "02",
      title: "MAUSAM-WEATHER",
      subtitle: "PERSONA-ADAPTIVE WEATHER INTELLIGENCE",
      category: "Web Development",
      thumbnail:
        "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?auto=format&fit=crop&w=1000&q=80",
      shortDescription:
        "Privacy-friendly, adaptive weather web application that prioritizes relevant alerts and derived metrics for farmers, runners, and parents.",
      technologies: ["React", "Vite", "MERN Stack", "IMD & Weather APIs"],
      overview:
        "A lightweight, responsive weather dashboard that dynamically ranks and highlights weather metrics tailored to the user's selected persona while keeping configuration local for privacy.",
      problemStatement:
        "Standardized weather apps (like the IMD Mausam app) show the same generic view to all users, creating high cognitive load where vital alerts are buried under unrelated metrics for diverse users like farmers, runners, and parents.",
      objective:
        "Deliver an adaptive, low-payload, privacy-friendly weather interface that surfaces derived, actionable metrics based on user persona.",
      technicalApproach:
        "Secure Profile Selection managed locally for privacy; Smart Data Integration fetching official IMD and third-party APIs; Dynamic Routing Engine filtering and ranking metrics by profile relevance; and a lightweight MERN + Vite responsive frontend.",
      innovation: [
        "Adaptive Homepage: Re-arranges the UI automatically, promoting the most relevant cards to the top.",
        "Useful Derived Metrics: Translates raw weather data into practical metrics (e.g., 'Safe Outdoor Hours' or 'Crop Irrigation Danger').",
        "Low Payload & Cache Focus: Conserves mobile data on slow networks by fetching and rendering only prioritized cards.",
        "Privacy-Friendly: Keeps configuration local to avoid tracking users' continuous, precise movements.",
      ],
      contribution:
        "Built the persona-driven metric routing logic, derived weather indicators, and responsive React/Vite dashboard.",
      metrics: [
        { label: "Privacy", value: "Local Storage" },
        { label: "Data Sources", value: "IMD + 3rd Party" },
        { label: "Performance", value: "Low Payload" },
      ],
      challenges:
        "Reducing cognitive load and mobile data usage while translating raw meteorological numbers into actionable persona insights.",
      futureImprovements: [
        "Behavioral Adaptive UI: Automatically learns preferences based on daily use without manual profile switching.",
        "Voice-First Integration: Generates multilingual voice alerts for farmers and the visually impaired.",
        "Public Crowdsourcing: Allows users to add visual street-level reports (like 'Flooded Street') to refine IMD forecasts.",
        "Offline Alert Backup: Implements PWA and cellular caching to ensure crucial warnings remain visible without network signals.",
      ],
      githubUrl: "https://github.com/saipriya2k7-cmd",
      demoUrl: "https://frutie-pie-nine.vercel.app",
    },
    {
      slug: "campus-bites",
      index: "03",
      title: "CAMPUS-BITES",
      subtitle: "AI CANTEEN CHATBOT & STAFF MANAGEMENT PANEL",
      category: "Generative AI",
      thumbnail:
        "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=80",
      shortDescription:
        "AI-powered canteen chatbot offering budget, craving, and dietary food recommendations alongside a real-time staff update panel.",
      technologies: ["HTML", "CSS", "JavaScript", "Gemini API", "Firebase", "Google AI Studio"],
      overview:
        "A smart campus canteen assistant powered by the Gemini API and Firebase that helps students discover menu options based on budget, cravings, and dietary needs while allowing staff to update prices and availability.",
      problemStatement:
        "Students often find it difficult to check canteen menus, food prices, availability, and suitable food options quickly. A smart chatbot can simplify this process.",
      objective:
        "Provide instant, personalized canteen food discovery for students and real-time menu management for canteen staff.",
      technicalApproach:
        "Built a responsive HTML/CSS/JavaScript frontend, integrated Gemini API via Google AI Studio for natural-language food recommendations, and connected Firebase for real-time database and authentication.",
      innovation: [
        "AI-powered food chatbot",
        "Budget-based food recommendations",
        "Craving and dietary preference-based suggestions",
        "Staff panel for updating menu, prices and availability",
        "Personalized food suggestions for students",
      ],
      contribution:
        "Developed the student AI chatbot flow, staff menu update panel, and Gemini + Firebase backend integration.",
      metrics: [
        { label: "AI Model", value: "Gemini API" },
        { label: "Backend", value: "Firebase Auth/DB" },
        { label: "Filters", value: "Budget & Diet" },
      ],
      challenges:
        "Synchronizing live canteen item availability and pricing with conversational Gemini API responses.",
      futureImprovements: [
        "Online food ordering and payment",
        "Multilingual chatbot support",
        "AI-based personalized recommendations",
        "Food waste prediction",
        "Mobile application for students",
      ],
      githubUrl: "https://github.com/saipriya2k7-cmd",
      demoUrl: "https://saipriya2k7-cmd.github.io/campus-bites/",
    },
  ],
  resume: {
    lastUpdated: "November 2026",
    fileUrl: "/Saipriya_V_Resume.pdf",
    summary:
      "2nd-year B.E. Computer Science (AI & ML) student at Mysuru Royal Institute of Technology (9.56 First Year CGPA), building practical AI/ML and web applications with Python, React, Django, REST APIs, and PostgreSQL.",
    highlights: [
      "9.56 CGPA in First Year & Best Student Recognition at Mysuru Royal Institute of Technology",
      "Built Portable AI Fruit Quality Scanner, Mausam-weather, and Campus-bites (Gemini API + Firebase)",
      "Hackathon finalist (2+), Smart India Hackathon (SIH) participant, and active CODEIS Club member",
    ],
  },
  contact: {
    email: "saipriya2k7@gmail.com",
    secondaryEmail: "4mu25ai034@mysururoyal.org",
    location: "Mysuru, Karnataka, India",
    github: "https://github.com/saipriya2k7-cmd",
    linkedin: "https://www.linkedin.com/in/saipriya-vasu-4b531a442/",
    huggingface: "https://huggingface.co/saipriya2k7",
    vercel: "https://vercel.com/saipriya7",
    invitationText:
      "I enjoy learning through hands-on projects, collaborating with others, and challenging myself to grow with every experience. Feel free to reach out for internships, hackathons, or AI/ML collaborations.",
  },
};