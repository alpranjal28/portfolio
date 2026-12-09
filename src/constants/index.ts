// Listed in display order: groups appear on the About page in the order of
// their first skill. Titles double as cursor-icon keys (lower-cased) in
// components/cursor.tsx, so keep them in sync when renaming.
export const skills = [
  // Languages
  { title: "TypeScript", type: "language" },
  { title: "JavaScript", type: "language" },
  { title: "HTML", type: "language" },
  { title: "CSS", type: "language" },

  // Frontend
  { title: "React", type: "frontend" },
  { title: "NextJS", type: "frontend" },
  { title: "Tailwind", type: "frontend" },
  { title: "Sass", type: "frontend" },
  { title: "Bootstrap", type: "frontend" },

  // Backend
  { title: "Node.js", type: "backend" },
  { title: "Express", type: "backend" },
  { title: "Bun", type: "backend" },
  { title: "Web Socket", type: "backend" },

  // Database
  { title: "PostgreSQL", type: "database" },
  { title: "MongoDB", type: "database" },
  { title: "MySQL", type: "database" },
  { title: "Prisma ORM", type: "database" },

  // Testing & QA
  { title: "Playwright", type: "testing & QA" },
  { title: "Cypress", type: "testing & QA" },
  { title: "Jest", type: "testing & QA" },
  { title: "Postman", type: "testing & QA" },

  // Cloud
  { title: "AWS S3", type: "cloud" },
  { title: "AWS EC2", type: "cloud" },
  { title: "AWS RDS", type: "cloud" },
  { title: "GCP", type: "cloud" },

  // DevOps
  { title: "Docker", type: "devops" },
  { title: "Turborepo", type: "devops" },

  // Libraries & UI
  { title: "Zustand", type: "library" },
  { title: "Redux", type: "library" },
  { title: "Motion.dev", type: "library" },
  { title: "Shadcn", type: "library" },
  { title: "Radix-UI", type: "library" },
  { title: "Material-UI", type: "library" },

  // Tools
  { title: "Git", type: "tools" },
  { title: "GitHub", type: "tools" },
  { title: "VS Code", type: "tools" },
  { title: "Linux", type: "tools" },
  { title: "Cloudinary", type: "tools" },
  { title: "Appwrite", type: "tools" },
  { title: "Twilio", type: "tools" },
];

export type Experience = {
  title: string;
  org: string;
  description: string;
  date: string;
  location: string;
};

// Newest first; rendered as the About page timeline.
export const experiences: Experience[] = [
  {
    title: "QA Lead & Frontend Developer",
    org: "Zendr",
    description:
      "Leading QA since July 2026: test strategy, Playwright E2E and API testing. Joined as frontend developer on the Next.js dashboard.",
    date: "Aug 2025 – Present",
    location: "Remote (London, UK)",
  },
  {
    title: "Full-stack Developer",
    org: "Freelance & personal projects",
    description:
      "Built and shipped full-stack apps, from Draw.app (real-time collaborative drawing) to an Airbnb clone and a food ordering app.",
    date: "2023 – 2025",
    location: "Remote",
  },
  {
    title: "M.Sc. Plant Biotechnology",
    org: "JNKVV, Jabalpur",
    description:
      "Where the analytical problem-solving started, before the switch to tech.",
    date: "2019 – 2022",
    location: "India",
  },
];

export const socials = [
  {
    title: "GitHub",
    url: "https://github.com/alpranjal28",
    alt: "github",
  },
  {
    title: "LinkedIn",
    url: "https://www.linkedin.com/in/pranjal-altherius-lakra/",
    alt: "linkedin",
  },
  {
    title: "Email",
    url: "https://mail.google.com/mail/u/0/?fs=1&to=alpranjal28@gmail.com&tf=cm",
    alt: "email",
  },
];

export const CONTACT = {
  email: "alpranjal28@gmail.com",
  github: "https://github.com/alpranjal28",
  linkedin: "https://www.linkedin.com/in/pranjal-altherius-lakra/",
};

export const SITE_URL = "https://www.altherius.in";
