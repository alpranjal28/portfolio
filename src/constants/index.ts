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
  { title: "BootStrap", type: "frontend" },

  // Backend
  { title: "Express", type: "backend" },
  { title: "Node.js", type: "backend" },
  { title: "Bun", type: "backend" },
  { title: "Web Socket", type: "backend" },

  // Database
  { title: "PostgreSQL", type: "database" },
  { title: "MongoDB", type: "database" },
  { title: "MySQL", type: "database" },
  { title: "Prisma ORM", type: "database" },

  // Cloud & DevOps
  { title: "AWS S3", type: "cloud" },
  { title: "AWS EC2", type: "cloud" },
  { title: "AWS RDS", type: "cloud" },
  { title: "Docker", type: "devops" },
  { title: "TurboRepo", type: "devops" },

  // Libraries & UI
  { title: "Shadcn", type: "library" },
  { title: "Material-UI", type: "library" },
  { title: "Radix-UI", type: "library" },
  { title: "Motion.dev", type: "library" },
  { title: "Zustand", type: "library" },
  { title: "Cypress", type: "library" },

  // Tools
  { title: "Git", type: "tools" },
  { title: "GitHub", type: "tools" },
  { title: "VS Code", type: "tools" },
  { title: "Postman", type: "tools" },
  { title: "Appwrite", type: "tools" },
  { title: "Cloudinary", type: "tools" },
  { title: "Twilio", type: "tools" },
  { title: "Linux", type: "tools" },
].sort((a, b) => a.title.localeCompare(b.title));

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
