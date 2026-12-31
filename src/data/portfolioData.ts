export type ProjectCategory = 'All' | 'MERN Stack' | 'Frontend & UI/UX' | 'Core CS & APIs';

export interface ArchitectureLayer {
  layer: string;
  title: string;
  detail: string;
}

export interface ProjectSlot {
  id: string;
  slotLabel: string;
  isConfigured: boolean;
  isFlagship?: boolean;
  title: string;
  tagline: string;
  category: Exclude<ProjectCategory, 'All'>;
  year: string;
  role: string;
  teamType: string;
  stack: string[];
  problemStatement: string;
  solutionApproach: string;
  uxDecisions: string[];
  engineeringHighlights: string[];
  challenges: string[];
  architecture?: ArchitectureLayer[];
  outcome: string;
  repoUrl: string;
  liveUrl: string;
  backendUrl?: string;
}

export interface ConceptIdea {
  index: string;
  name: string;
  summary: string;
  domain: string;
}

export interface FresherProfile {
  name: string;
  email: string;
  location: string;
  relocation: string;
  targetRole: string;
  availability: string;
  headline: string;
  bio: string;
  degree: string;
  specialization: string;
  institution: string;
  graduationYear: string;
  cgpa: string;
  coursework: string;
  primaryLanguages: string;
  dsaSolved: string;
  contestStanding: string;
  githubUrl: string;
  linkedinUrl: string;
  leetcodeUrl: string;
  certifications: string[];
}

export interface SkillGroup {
  number: string;
  domain: string;
  subtitle: string;
  skills: string;
}

export const PROFILE_STORAGE_KEY = 'fresher_portfolio_profile_v4';
export const PROJECTS_STORAGE_KEY = 'fresher_portfolio_projects_v3';

export const DEFAULT_PROFILE: FresherProfile = {
  name: 'Sukumar Kamapalli',
  email: 'kamapallisukumar@gmail.com',
  location: 'Nellore, Andhra Pradesh, India',
  relocation: 'Open to opportunities',
  targetRole: 'SDE Intern · MERN Full-Stack · Backend Developer',
  availability: 'Immediate for internships',
  headline: 'Building reliable full-stack web apps with clean UI/UX.',
  bio: 'B.Tech CSE (AI & ML) undergraduate (2027) focused on C++ problem-solving, Core CS fundamentals, and end-to-end MERN stack engineering with thoughtful, accessible user interfaces.',
  degree: 'B.Tech in Computer Science and Engineering',
  specialization: 'AI & ML',
  institution: 'Geethanjali Institute of Science and Technology',
  graduationYear: '2027',
  cgpa: '7.89 / 10 CGPA',
  coursework:
    'Data Structures & Algorithms · OOP · DBMS & SQL · Operating Systems · Computer Networks · AI & Machine Learning',
  primaryLanguages: 'C++ (DSA & problem-solving) · JavaScript (web development) · Python (fundamentals)',
  dsaSolved: '',
  contestStanding: '',
  githubUrl: 'https://github.com/Suku8008m',
  linkedinUrl: 'https://www.linkedin.com/in/sukumar-kamapalli/',
  leetcodeUrl: '',
  certifications: [
    'NxtWave CCBP 4.0 — Software Development Engineer learning pathway (in progress)',
  ],
};

export const DEFAULT_PROJECT_SLOTS: ProjectSlot[] = [
  {
    id: 'bookmydoctor',
    slotLabel: '01',
    isConfigured: true,
    isFlagship: true,
    title: 'BookMyDoctor',
    tagline:
      'A full-stack doctor appointment booking platform connecting patients, doctors, and administrators through role-based dashboards, OTP-verified auth, slot locking, and integrated payments.',
    category: 'MERN Stack',
    year: '2026',
    role: 'Full-Stack Developer',
    teamType: 'Completed Build',
    stack: [
      'React.js',
      'Vite',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Mongoose',
      'JWT & Cookies',
      'Brevo OTP',
      'Cloudinary',
      'Razorpay',
      'Render',
    ],
    problemStatement:
      'Manual appointment scheduling creates friction for patients, double-booking risks for clinics, and fragmented oversight for administrators. BookMyDoctor centralizes booking, verification, availability, and payments into a single web platform.',
    solutionApproach:
      'Engineered a decoupled MERN architecture with React + Vite on the frontend and Express + MongoDB/Mongoose REST APIs on the backend. Protected sensitive routes with HTTP-only JWT cookies, role-based access control, request rate limiting, and automated cleanup of expired appointment reservations.',
    uxDecisions: [
      'Separated patient, doctor, and admin workflows into focused dashboards so each role sees only relevant actions.',
      'Added specialty-based doctor filtering and a built-in AI chatbot to help patients quickly find the right specialist.',
      'Structured seven-day availability selection with clear slot states to prevent booking confusion.',
    ],
    engineeringHighlights: [
      'Implemented role-based authentication using JWT stored in HTTP-only cookies alongside Brevo email OTP verification with a 3-minute expiration window.',
      'Built temporary 15-minute appointment slot reservations with automated cleanup to prevent concurrent double-booking.',
      'Integrated Cloudinary for media management and Razorpay for end-to-end payment processing.',
      'Applied request rate limiting on sensitive endpoints and deployed both frontend and backend services on Render.',
    ],
    challenges: [
      'Preventing multiple users from claiming the same doctor slot concurrently — solved using temporary 15-minute reservations with automated expiration cleanup.',
      'Hardening authentication flows — solved with role-based access control, HTTP-only JWT cookies, 3-minute expiring email OTPs, and rate limiting.',
    ],
    architecture: [
      {
        layer: 'Client',
        title: 'React + Vite UI',
        detail: 'Patient, Doctor & Admin dashboards · filtering & chatbot',
      },
      {
        layer: 'Security',
        title: 'Auth & Rate Limit',
        detail: 'JWT HTTP-only cookies · RBAC · 3-min Brevo OTP',
      },
      {
        layer: 'API & Logic',
        title: 'Express + Node.js',
        detail: '7-day slots · 15-min TTL locks · automated cleanup',
      },
      {
        layer: 'Data & Cloud',
        title: 'MongoDB & Integrations',
        detail: 'Mongoose · Cloudinary · Razorpay · deployed on Render',
      },
    ],
    outcome: 'Live full-stack deployment on Render covering patient, doctor & admin workflows',
    repoUrl: 'https://github.com/Suku8008m/Suku8008m-BookMyDoctor',
    liveUrl: 'https://sukumar-bookmydoctor.onrender.com',
    backendUrl: 'https://bookmydoctor-backend-fn63.onrender.com',
  },
];

export const CONCEPT_IDEAS: ConceptIdea[] = [
  {
    index: '01',
    name: 'RoadSense',
    summary: 'Road infrastructure intelligence platform.',
    domain: 'Civic & Intelligence',
  },
  {
    index: '02',
    name: 'CivicTrack',
    summary: 'Public complaint resolution platform.',
    domain: 'Full-Stack Web',
  },
  {
    index: '03',
    name: 'QueueLess',
    summary: 'Real-time queue management system.',
    domain: 'Real-Time Systems',
  },
  {
    index: '04',
    name: 'KnowledgeOS',
    summary: 'AI-powered personal document assistant.',
    domain: 'AI & Productivity',
  },
  {
    index: '05',
    name: 'GhostOS',
    summary: 'Autonomous personal computer agent for managing files, applications, and multi-step workflows.',
    domain: 'AI Agents',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    number: '01',
    domain: 'Languages',
    subtitle: 'Problem solving & web development',
    skills:
      'C++ (Data Structures & Algorithms) · JavaScript (Full-Stack Web Development) · Python (Programming Fundamentals & AI/ML Coursework)',
  },
  {
    number: '02',
    domain: 'MERN Stack',
    subtitle: 'Primary production build ecosystem',
    skills:
      'MongoDB · Mongoose (Schema Design & Queries) · Express.js (REST APIs, Middleware, Rate Limiting) · React.js (Vite, Hooks, Dashboards) · Node.js',
  },
  {
    number: '03',
    domain: 'Security & Integrations',
    subtitle: 'Applied in BookMyDoctor',
    skills:
      'JWT Authentication · HTTP-Only Cookies · Role-Based Access Control (RBAC) · Brevo Email OTP · Razorpay Payments · Cloudinary Media · Render Deployment',
  },
  {
    number: '04',
    domain: 'CS Core & Beyond MERN',
    subtitle: 'Foundations for SDE engineering teams',
    skills:
      'Data Structures & Algorithms · OOP · DBMS & SQL · Operating Systems · Computer Networks · Git & GitHub · Responsive UI/UX · Accessibility & Clean State Handling · AI & ML Specialization',
  },
];

export const BUILD_PRINCIPLES = [
  {
    step: '01',
    title: 'Understand',
    detail: 'Map user roles, workflows, and edge cases before designing APIs or screens.',
  },
  {
    step: '02',
    title: 'Secure & model',
    detail: 'Plan MongoDB schemas, RBAC boundaries, validation, and reservation safeguards.',
  },
  {
    step: '03',
    title: 'Build cleanly',
    detail: 'Develop modular React views and REST endpoints with clear loading and error states.',
  },
  {
    step: '04',
    title: 'Deploy & document',
    detail: 'Ship live frontend and backend services with transparent GitHub repositories.',
  },
];
