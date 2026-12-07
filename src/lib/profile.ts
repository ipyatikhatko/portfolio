export const profile = {
  name: "Ilya Pyatikhatko",
  role: "Full-stack software engineer",
  email: "elijah.pyatikhatko@gmail.com",
  telegram: "https://t.me/ep1s0de",
  github: "https://github.com/ipyatikhatko",
  location: "Kyiv, Ukraine",
  pdf: "/Ilya_Pyatikhatko_CV.pdf",
};
// Set NEXT_PUBLIC_SITE_URL to the production origin before deployment.
const configuredOrigin =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : undefined);
export const siteUrl = configuredOrigin
  ? new URL(configuredOrigin).origin
  : undefined;
export const experience = [
  {
    id: "aim",
    company: "AIM",
    role: "Software Engineer",
    start: "Dec 2025",
    end: "Present",
    dateTime: "2025-12",
    category: "Architecture & modernization",
    intro:
      "Modernizing a business platform across frontend architecture, authorization and backend delivery.",
    bullets: [
      "Drove modernization of a Next.js business platform by replacing legacy Redux/Axios data access with TanStack Query and OpenAPI-generated TypeScript clients, removing manually maintained API interfaces.",
      "Co-designed resource/action-based RBAC to replace hardcoded role logic; contributed reusable FastAPI permission dependencies for endpoint authorization.",
      "Built a development-only frontend permissions debugger to inspect access rules and validate permission-sensitive UI behavior.",
      "Designed and implemented a modular FastAPI backend monorepo with shared authorization/database components and path-based CI/CD for selective service deployments.",
    ],
    tags: [
      "Next.js",
      "TypeScript",
      "TanStack Query",
      "OpenAPI",
      "FastAPI",
      "RBAC",
    ],
  },
  {
    id: "b2b",
    company: "B2B Contract",
    role: "React / TypeScript Engineer",
    start: "Jun 2024",
    end: "Aug 2025",
    dateTime: "2024-06",
    category: "Real-time SaaS",
    intro:
      "Led frontend implementation for a confidential subscription SaaS, from initial MVP through a production-focused redesign.",
    bullets: [
      "Designed modular application structure and a reusable real-time data-table ecosystem using TanStack Table, TanStack Virtual, Socket.IO, shared hooks and configurable cells.",
      "Implemented snapshot-based synchronization for live data and frontend flows for authentication options, MFA, subscriptions and large CSV exports.",
      "Contributed to redesigned branding, dark mode and automated tests for selected production business flows.",
    ],
    tags: [
      "React",
      "TypeScript",
      "TanStack Table",
      "TanStack Virtual",
      "Socket.IO",
      "Automated tests",
    ],
  },
  {
    id: "incode",
    company: "Incode Group",
    role: "React / Next.js Engineer",
    start: "Mar 2022",
    end: "Apr 2024",
    dateTime: "2022-03",
    category: "Technical leadership",
    intro:
      "Owned frontend technical direction for a confidential enterprise reporting platform and contributed to a consumer web application.",
    bullets: [
      "Owned frontend technology choices, architecture, UI library selection and initial setup for a confidential enterprise reporting platform.",
      "Led development of complex business logic, real-time monitoring interfaces and streaming-log experiences, with attention to performance for large dynamic datasets.",
      "Delegated UI work, reviewed code and mentored a junior frontend engineer through increasingly independent feature delivery and a planned knowledge transfer.",
      "Contributed to a separate consumer web application, working on search and settings functionality.",
    ],
    tags: [
      "React",
      "Next.js",
      "Architecture",
      "Data visualization",
      "Mentoring",
    ],
  },
  {
    id: "independent",
    company: "Independent Contract",
    role: "Full-Stack Web Developer",
    start: "Dec 2021",
    end: "Feb 2022",
    dateTime: "2021-12",
    category: "Business automation",
    intro:
      "Independently delivered a business automation application that synchronized cloud-stored listing assets with an online marketplace.",
    bullets: [
      "Built a React/MUI dashboard and Express.js backend with OAuth integrations and publication progress indicators.",
    ],
    tags: ["React", "MUI", "Express.js", "OAuth", "API integrations"],
  },
  {
    id: "ftech",
    company: "FTECH",
    role: "Frontend Developer",
    start: "Nov 2019",
    end: "Dec 2021",
    dateTime: "2019-11",
    category: "Public-sector applications",
    intro:
      "Developed government-sector dashboards, CRM interfaces and data visualizations for municipal departments.",
    bullets: [
      "Created reusable vanilla JavaScript modules within an established application platform and advocated React/Express-based modernization.",
      "Shared platform-specific knowledge and technical guidance with junior frontend engineers.",
    ],
    tags: ["JavaScript", "Dashboards", "CRM", "Data visualization"],
  },
];
export const expertise = [
  {
    title: "Frontend architecture",
    items:
      "JavaScript, TypeScript, React, Next.js, Vite, React Router, Tailwind CSS, Radix UI, MUI",
  },
  {
    title: "Data & real-time systems",
    items:
      "TanStack Query, Table & Virtual, WebSockets, Socket.IO, Server-Sent Events, data visualization",
  },
  {
    title: "Backend & APIs",
    items:
      "Node.js, Express.js, NestJS, Python, FastAPI, REST, OpenAPI, PostgreSQL, RBAC, OAuth integrations",
  },
  {
    title: "Delivery & quality",
    items:
      "AWS, Google Cloud, Docker, GitHub Actions, path-based CI/CD, Jest, Vitest, monorepo design",
  },
];
