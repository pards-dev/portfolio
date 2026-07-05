import type { Project } from "@/types/project";

export const projects: Project[] = [
  {
    id: "baybayin",

    featured: true,

    category: "Thesis Project",

    title: "Baybayin",

    subtitle: "A Gamified Mobile Application",

    overview:
      "Baybayin is an Android mobile application developed as my undergraduate thesis to help users learn the traditional Tagalog Baybayin writing system through interactive lessons, quizzes, gamification, and AI-powered handwriting recognition.",

    description:
      "The application combines educational content with modern technology to provide an engaging learning experience while promoting awareness and preservation of the historical Filipino writing system.",

    problem:
      "Many Filipinos are unfamiliar with the Baybayin writing system due to limited educational resources and a lack of interactive learning platforms. Traditional learning methods often fail to sustain learners' engagement and provide little opportunity for practical writing exercises.",

    solution:
      "The application introduces a gamified learning environment with structured lessons, quizzes, writing exercises, and AI-powered handwriting recognition. This approach makes learning Baybayin interactive, enjoyable, and accessible on Android devices.",

    development:
      "The project was developed using React Native and TypeScript for the mobile application, Firebase for backend services, Python and TensorFlow for the handwriting recognition model, and Google Colab for model training. The application followed an iterative development process involving requirement analysis, design, implementation, testing, and user evaluation.",

    lessons:
      "Developing this thesis strengthened my understanding of mobile application development, machine learning integration, UI/UX design, software engineering principles, and research methodology. It also improved my ability to solve real-world software challenges through iterative development.",

    platform: "Android",

    duration: "2025 – 2026",

    status: "Completed",

    highlights: [
      "AI Handwriting Recognition",
      "Interactive Lessons",
      "Gamified Learning",
      "Progress Tracking",
    ],

    technologies: [
      "React Native",
      "Expo",
      "TypeScript",
      "TensorFlow",
      "Python",
      "Firebase",
    ],

    images: [
      "/images/profile.jpg",
      "/images/profile.jpg",
      "/images/profile.jpg",
    ],

    github: "",

    demo: "",

    year: "2026",
  },

  {
    id: "digital-repository",

    featured: true,

    category: "Internship Project",

    title: "Digital Repository System",

    subtitle: "Cybercrime Incident Management Repository",

    overview:
      "A secure web-based repository developed during my internship at the Regional Anti-Cybercrime Unit 5 to efficiently manage cybercrime-related documents, reports, and digital records.",

    description:
      "The Digital Repository System was designed to modernize the management of cybercrime documentation by providing secure storage, efficient searching, and organized record management for authorized personnel.",

    problem:
      "Managing cybercrime-related documents manually made retrieval, organization, and long-term record management inefficient. Existing processes also increased the risk of misplaced records and inconsistent documentation.",

    solution:
      "The system centralizes cybercrime records into a secure web application with structured organization, search functionality, role-based access control, and efficient document management to improve operational workflow.",

    development:
      "The project was developed during my 324-hour internship using Next.js, TypeScript, Supabase, and Tailwind CSS. I contributed to system development, documentation, testing, and interface improvements while collaborating with the Regional Anti-Cybercrime Unit 5.",

    lessons:
      "Working on this project enhanced my understanding of full-stack web development, database management, authentication, documentation, teamwork, and the practical application of software engineering in a government environment.",

    platform: "Web",

    duration: "2026",

    status: "Completed",

    highlights: [
      "Role-Based Access Control",
      "Document Management",
      "Search & Filtering",
      "Secure Repository",
    ],

    technologies: [
      "Next.js",
      "TypeScript",
      "Supabase",
      "Tailwind CSS",
    ],

    images: [
      "/images/profile.jpg",
      "/images/profile.jpg",
      "/images/profile.jpg",
    ],

    github: "",

    demo: "",

    year: "2026",
  },
];