import {
  FaReact, FaNodeJs, FaJava, FaGitAlt, FaGithub, FaAws, FaLinux, FaKey,
  FaUserShield, FaLayerGroup, FaRobot, FaBrain, FaServer,
} from "react-icons/fa";
import {
  SiJavascript, SiTypescript, SiTailwindcss, SiExpress, SiMysql, SiMongodb, SiRedux,
  SiPostman, SiNextdotjs, SiNestjs, SiPostgresql, SiPrisma, SiNginx, SiPm2, SiVercel,
  SiRender, SiJsonwebtokens, SiSocketdotio, SiGooglegemini, SiFramer, SiHtml5, SiCss,
  SiLetsencrypt,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";

export const profile = {
  name: "Sankeerth Gandla",
  firstName: "Sankeerth",
  lastName: "Gandla",
  initials: "SG",
  role: "Full Stack Developer",
  roles: ["Full Stack Developer", "SaaS Builder", "Backend Engineer", "AI Integrator"],
  location: "Hyderabad, India",
  email: "sankeerth6655@gmail.com",
  github: "https://github.com/Sankeerth6655",
  linkedin: "https://www.linkedin.com/in/sankeerthgandla/",
  currently: { title: "Full Stack Developer", company: "Aisova Technologies" },
  summary:
    "I build scalable SaaS products end to end, from multi-tenant platforms and authentication systems to REST APIs, AI-powered features and AWS deployments.",
  about: [
    "I'm a Full Stack Developer who owns features end to end, from the database schema to the last pixel. I work in TypeScript across React, Next.js, Node.js and NestJS, designing REST APIs, secure auth with JWT, OAuth and role-based access, and multi-tenant data models on PostgreSQL and MongoDB with Prisma.",
    "I build fast, responsive interfaces with Tailwind and Redux Toolkit, ship to production on AWS with Nginx, PM2 and SSL, and add AI where it genuinely helps using the Gemini API. I care about clean architecture, readable code and products that hold up under real users and real traffic.",
  ],
};

export const skillGroups = [
  {
    id: "frontend", label: "Frontend", color: "var(--a)",
    items: [
      { name: "React.js", icon: FaReact }, { name: "Next.js", icon: SiNextdotjs },
      { name: "HTML5", icon: SiHtml5 }, { name: "CSS3", icon: SiCss },
      { name: "Tailwind CSS", icon: SiTailwindcss }, { name: "Redux Toolkit", icon: SiRedux },
      { name: "RTK Query", icon: SiRedux }, { name: "Framer Motion", icon: SiFramer },
    ],
  },
  {
    id: "backend", label: "Backend", color: "var(--b)",
    items: [
      { name: "Node.js", icon: FaNodeJs }, { name: "Express.js", icon: SiExpress },
      { name: "NestJS", icon: SiNestjs }, { name: "REST APIs", icon: FaServer },
      { name: "JWT Auth", icon: SiJsonwebtokens }, { name: "OAuth 2.0", icon: FaKey },
      { name: "RBAC", icon: FaUserShield }, { name: "Socket.IO", icon: SiSocketdotio },
    ],
  },
  {
    id: "database", label: "Databases", color: "var(--c)",
    items: [
      { name: "PostgreSQL", icon: SiPostgresql }, { name: "MongoDB", icon: SiMongodb },
      { name: "MySQL", icon: SiMysql }, { name: "Prisma ORM", icon: SiPrisma },
    ],
  },
  {
    id: "cloud", label: "Cloud & DevOps", color: "var(--a)",
    items: [
      { name: "AWS EC2", icon: FaAws }, { name: "AWS RDS", icon: FaAws },
      { name: "Nginx", icon: SiNginx }, { name: "PM2", icon: SiPm2 },
      { name: "Linux", icon: FaLinux }, { name: "SSL & DNS", icon: SiLetsencrypt },
      { name: "Vercel", icon: SiVercel }, { name: "Render", icon: SiRender },
    ],
  },
  {
    id: "ai", label: "AI & Architecture", color: "var(--b)",
    items: [
      { name: "AI Integration", icon: FaRobot }, { name: "Gemini API", icon: SiGooglegemini },
      { name: "Prompt Engineering", icon: FaBrain }, { name: "Multi-Tenant SaaS", icon: FaLayerGroup },
    ],
  },
  {
    id: "languages", label: "Languages", color: "var(--c)",
    items: [
      { name: "TypeScript", icon: SiTypescript }, { name: "JavaScript", icon: SiJavascript },
      { name: "Java", icon: FaJava }, { name: "C", glyph: "C" },
    ],
  },
  {
    id: "tools", label: "Tools", color: "var(--a)",
    items: [
      { name: "Git", icon: FaGitAlt }, { name: "GitHub", icon: FaGithub },
      { name: "Postman", icon: SiPostman }, { name: "VS Code", icon: VscVscode },
    ],
  },
];

export const allSkills = skillGroups.flatMap((g) => g.items.map((s) => ({ ...s, group: g.label })));

export const stats = [
  { value: 2, suffix: "", label: "Production SaaS platforms" },
  { value: allSkills.length, suffix: "+", label: "Technologies in my stack" },
  { value: skillGroups.length, suffix: "", label: "Skill domains" },
  { value: 5, suffix: "+", label: "Projects built" },
];

export const experience = [
  {
    company: "Aisova Technologies Pvt Ltd",
    role: "Full Stack Developer",
    current: true,
    products: [
      {
        name: "First4X",
        tagline: "Multi-tenant Forex CRM",
        points: [
          "Built Broker Admin, Client and KYC modules on a multi-tenant architecture",
          "Implemented authentication with refresh tokens and role-based access control",
          "Designed RESTful APIs and a scalable PostgreSQL + Prisma schema",
        ],
        tags: ["Next.js", "NestJS", "TypeScript", "PostgreSQL", "Prisma"],
      },
      {
        name: "Trendzity",
        tagline: "AI-powered influencer marketing",
        points: [
          "Shipped OAuth integrations, campaign management and KYC workflows",
          "Enhanced backend APIs for creators and brands",
          "Deployed to production on AWS EC2 and RDS with Nginx and PM2",
        ],
        tags: ["React.js", "Node.js", "Express.js", "PostgreSQL", "AWS"],
      },
    ],
  },
];

export const projects = [
  {
    name: "First4X",
    kind: "work",
    live: "https://first4x.com",
    tagline: "Multi-tenant Forex CRM",
    description:
      "A multi-tenant CRM for Forex brokers with separate Broker Admin and Client portals, KYC, tenant management and secure, role-based access.",
    features: ["Broker Admin & Client portals", "KYC workflows", "Refresh-token auth + RBAC", "Tenant management"],
    tags: ["Next.js", "NestJS", "TypeScript", "PostgreSQL", "Prisma", "AWS EC2"],
    badge: "Company project · Aisova",
  },
  {
    name: "Trendzity",
    kind: "work",
    live: "https://trendzity.com",
    tagline: "AI influencer marketing platform",
    description:
      "An AI-powered platform that connects brands and influencers, with OAuth sign-in, campaign management, KYC and a production AWS setup.",
    features: ["OAuth integrations", "Campaign management", "KYC workflows", "AWS · Nginx · PM2 · SSL"],
    tags: ["React.js", "Node.js", "Express.js", "TypeScript", "PostgreSQL"],
    badge: "Company project · Aisova",
  },
  {
    name: "Prompt2Learn",
    kind: "personal",
    live: "https://prompt2learn.vercel.app",
    tagline: "AI-powered personalized learning",
    description:
      "Creates personalized learning roadmaps, study plans and concept explanations with Gemini AI, plus an AI Mentor that answers your doubts in a conversation.",
    features: ["AI-generated roadmaps", "AI Mentor chat", "JWT authentication", "Progress dashboard"],
    tags: ["MongoDB", "Express.js", "React.js", "Node.js", "TypeScript", "Gemini API"],
    github: "https://github.com/Sankeerth6655/prompt2learn",
  },
  {
    name: "QuickChat",
    kind: "personal",
    tagline: "Real-time chat application",
    description:
      "A full-stack real-time chat app with instant messaging, live presence, secure authentication and a responsive UI on every device.",
    features: ["Real-time messaging", "Online presence", "Secure auth", "Responsive UI"],
    tags: ["MongoDB", "Express.js", "React.js", "Node.js", "Socket.IO"],
    github: "https://github.com/Sankeerth6655/QuickChat-AI",
  },
  {
    name: "BookMyMovie",
    kind: "personal",
    live: "https://getbookmymovie.vercel.app",
    tagline: "Movie ticket booking",
    description:
      "A movie ticket booking app with validated sign-up and login, movie listings, interactive seat selection and booking confirmation.",
    features: ["Auth with validation", "Movie listings", "Seat selection", "Booking confirmation"],
    tags: ["React.js", "JavaScript", "CSS"],
    github: "https://github.com/Sankeerth6655/movie-booking-system",
  },
  {
    name: "SystemDesign",
    kind: "personal",
    live: "https://getsystemdesign.vercel.app",
    github: "https://github.com/Sankeerth6655/system-design",
    tagline: "AI app-architecture planner",
    description:
      "Describe an app and its tech stack, and it generates everything needed to build it from scratch: system architecture, API design, data models and a step-by-step implementation plan, saved to your dashboard.",
    features: ["Architecture generation", "API & data model design", "Implementation plans", "Saved to dashboard"],
    tags: ["React.js", "Node.js", "Express.js", "MongoDB", "Gemini API"],
  },
];

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];
