import type {
  NavLink,
  Project,
  SkillGroup,
  Social,
  Stat,
  TimelineEntry,
} from "./types";

const GH = "https://github.com/devMonkRahul";

export const profile = {
  name: "Rahul Pal",
  firstName: "Rahul",
  title: "Full Stack AI Engineer",
  /** Cycled by the hero typewriter. */
  roles: [
    "Full Stack AI Engineer",
    "Problem Solver",
    "Full Stack Developer",
    "ML & Vision Enthusiast",
  ],
  tagline:
    "I turn ideas into intelligent, scalable software — spanning AI/ML systems, full-stack web apps, and developer tools.",
  bio: [
    "I'm a full-stack developer who loves turning ideas into reality through code. I build scalable web applications, ML solutions in computer vision and real-time systems, and the occasional Web3 experiment.",
    "I've published an open-source npm auth toolkit, shipped full-stack apps end to end, and fine-tuned YOLO models for detection. I'm equally at home wiring up a Next.js frontend, a FastAPI backend, or a Linux box (Ubuntu, Kali, Arch).",
  ],
  location: "Kolkata, India",
  email: "rahulpal521843@gmail.com",
  githubUsername: "devMonkRahul",
  openToWork: true,
  /** Drop a PDF in /public and set this to e.g. "/Rahul_Pal_Resume.pdf" to show the Résumé button. */
  resumeUrl: "",
};

export const navLinks: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const socials: Social[] = [
  { name: "GitHub", label: "GitHub", href: GH },
  { name: "LinkedIn", label: "LinkedIn", href: "https://linkedin.com/in/rahul---pal" },
  { name: "X", label: "X (Twitter)", href: "https://x.com/Rahul___Pal" },
  { name: "Email", label: "Email", href: "mailto:rahulpal521843@gmail.com" },
];

export const stats: Stat[] = [
  { value: "50+", label: "Repositories" },
  { value: "1", label: "npm package" },
  { value: "20+", label: "Technologies" },
];

export const skillGroups: SkillGroup[] = [
  { title: "Languages", items: ["JavaScript", "TypeScript", "Python", "Java", "Dart"] },
  { title: "Frontend", items: ["React", "Next.js", "Tailwind CSS", "HTML5", "CSS3"] },
  { title: "Backend", items: ["Node.js", "Express.js", "Django", "Flask", "FastAPI", "Spring Boot"] },
  { title: "AI / ML & Vision", items: ["YOLO", "TensorFlow", "OpenCV", "scikit-learn", "dlib"] },
  { title: "Databases", items: ["MongoDB", "PostgreSQL", "MySQL", "Redis"] },
  { title: "DevOps & Cloud", items: ["Docker", "Kubernetes", "Kafka", "AWS", "Git"] },
  { title: "Mobile & Web3", items: ["Flutter", "Android", "Ethereum", "Solidity"] },
];

export const projects: Project[] = [
  {
    slug: "complete-auth-toolkit",
    title: "complete-auth-toolkit",
    category: "Dev Tools",
    description:
      "A published npm package for Node.js authentication — JWT access/refresh tokens, password hashing & strength validation, OTP, and secure token generation.",
    tech: ["Node.js", "JavaScript", "JWT", "npm"],
    github: `${GH}/complete-auth-toolkit`,
    npm: "https://www.npmjs.com/package/complete-auth-toolkit",
    stars: 5,
    highlight: "npm · 5★",
    featured: true,
  },
  {
    slug: "dbcopy",
    title: "dbcopy",
    category: "Dev Tools",
    description:
      "Backup, restore, and full-copy PostgreSQL databases from a CLI or web dashboard. Auto-provisions native client binaries; an adapter architecture makes adding more engines straightforward.",
    tech: ["Python", "FastAPI", "PostgreSQL", "CLI"],
    github: `${GH}/dbcopy`,
    highlight: "CLI + dashboard",
    featured: true,
  },
  {
    slug: "visionbox",
    title: "VisionBox",
    category: "AI/ML",
    description:
      "A YOLO11 model fine-tuned to detect animals and the pose they're in, served through a simple Streamlit app for hands-on computer-vision learning.",
    tech: ["Python", "YOLO11", "Streamlit", "OpenCV"],
    github: `${GH}/VisionBox`,
    highlight: "Computer vision",
    featured: true,
  },
  {
    slug: "face-recognition-attendance",
    title: "Face Recognition Attendance",
    category: "AI/ML",
    description:
      "A real-time face-recognition attendance system with head-pose detection to prevent proxy attendance, backed by MySQL.",
    tech: ["Python", "dlib", "OpenCV", "MySQL"],
    github: `${GH}/Face_recognition_system`,
    stars: 2,
    highlight: "Real-time CV",
    featured: true,
  },
  {
    slug: "next-mistry-message",
    title: "Next Mistry Message",
    category: "Full-Stack",
    description:
      "An anonymous messaging app with AI-powered message suggestions, secure auth with email verification, and full message management.",
    tech: ["Next.js", "TypeScript", "MongoDB", "NextAuth"],
    github: `${GH}/Next-Mistry-Message`,
    demo: "https://next-mistry-message.vercel.app",
    highlight: "Live demo",
    featured: true,
  },
  {
    slug: "expense-tracker",
    title: "Expense Tracker",
    category: "Full-Stack",
    description:
      "A full-stack expense tracker with budgets, income tracking, and interactive analytics — a React + Redux Toolkit frontend and a Node/Express + MongoDB backend.",
    tech: ["React", "Redux", "Node.js", "Chart.js"],
    github: `${GH}/Expense-Tracker-Frontend`,
    githubBackend: `${GH}/Expense-Tracker-Backend`,
    demo: "https://expense-tracker-mu-wheat.vercel.app",
    stars: 1,
    highlight: "Live demo",
    featured: true,
  },

  // ---- Additional projects (shown on the /projects page) ----------------
  {
    slug: "crop-recommendation-system",
    title: "Crop Recommendation System",
    category: "AI/ML",
    description:
      "An ML system that recommends suitable crops from soil and climate parameters, served via a Streamlit app.",
    tech: ["Python", "scikit-learn", "Streamlit"],
    github: `${GH}/crop-recommendation-system`,
  },
  {
    slug: "fruit-vegetable-recognition",
    title: "Fruit & Vegetable Recognition",
    category: "AI/ML",
    description:
      "Real-time fruit and vegetable classification using deep learning and computer vision.",
    tech: ["Python", "TensorFlow", "OpenCV"],
    github: `${GH}/Fruit-Vegetable-Recognitions`,
  },
  {
    slug: "next-auth",
    title: "Next Auth",
    category: "Full-Stack",
    description:
      "A production-style authentication flow built on Next.js and NextAuth with modern session handling.",
    tech: ["Next.js", "TypeScript", "NextAuth"],
    github: `${GH}/Next-Auth`,
  },
  {
    slug: "nodejs-express-template",
    title: "Node.js Express Template",
    category: "Dev Tools",
    description:
      "A batteries-included Node.js + Express starter with a clean, scalable project structure.",
    tech: ["Node.js", "Express.js", "JavaScript"],
    github: `${GH}/NodeJS_Express_Template`,
    stars: 1,
  },
  {
    slug: "appwrite-blog",
    title: "Appwrite Blog App",
    category: "Full-Stack",
    description:
      "A full-featured blog app with authentication and rich content management, powered by Appwrite.",
    tech: ["React", "Appwrite", "Redux"],
    github: `${GH}/BlogApp-using-Appwrite`,
    demo: "https://appwriteblog-lime.vercel.app",
  },
  {
    slug: "aptos-supply-chain",
    title: "Aptos Seafood Supply Chain",
    category: "Web3",
    description:
      "A blockchain seafood supply-chain tracker built on the Aptos network with Move smart contracts.",
    tech: ["Move", "Aptos", "Web3"],
    github: `${GH}/Web3-aptos-Seafood-supply-chain`,
  },
  {
    slug: "eth-todo-list",
    title: "ETH Todo List",
    category: "Web3",
    description:
      "A decentralized to-do app on Ethereum with Solidity smart contracts and a web3 frontend.",
    tech: ["Solidity", "Ethereum", "JavaScript"],
    github: `${GH}/ETH-TodoList`,
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

// ⚠️ EDIT ME — placeholder experience & education.
// Replace with your real roles, companies, dates, and details.
export const experience: TimelineEntry[] = [
  {
    period: "2025 — Present",
    title: "Freelance Full-Stack & AI Developer",
    org: "Self-employed",
    kind: "work",
    description:
      "Building full-stack web apps and ML-powered tools for clients — from auth systems and dashboards to computer-vision prototypes.",
    tags: ["Next.js", "Python", "FastAPI"],
  },
  {
    period: "2024",
    title: "Frontend Developer Intern",
    org: "Add your company",
    kind: "work",
    description:
      "Placeholder role — replace with your real internship: what you built, the stack you used, and the impact you had.",
    tags: ["React", "TypeScript"],
  },
  {
    period: "2022 — 2026",
    title: "B.Tech, Information Technology",
    org: "IEM / UEM, Kolkata",
    kind: "education",
    description:
      "Coursework across data structures, DBMS, machine learning, and web technologies, with plenty of hands-on project work.",
    tags: ["CS", "ML", "Web"],
  },
];
