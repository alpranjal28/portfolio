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
  { title: "Next.js", type: "frontend" },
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

/** Display names for skill groups (the `type` keys above). */
export const skillGroupLabels: Record<string, string> = {
  language: "Languages",
  frontend: "Frontend",
  backend: "Backend",
  database: "Databases",
  "testing & QA": "Testing & QA",
  cloud: "Cloud",
  devops: "DevOps",
  library: "Libraries & UI",
  tools: "Tools",
};

/** Highlighted above the full list. Titles must match entries in `skills`. */
export const coreSkills = [
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "PostgreSQL",
  "Playwright",
];

export type Experience = {
  title: string;
  org: string;
  description: string;
  highlights?: string[];
  tags?: string[];
  link?: { label: string; url: string };
  date: string;
  location: string;
};

// Newest first; rendered as the About page timeline.
export const experiences: Experience[] = [
  {
    title: "QA Lead & Frontend Developer",
    org: "Zendr Business",
    description:
      "QA Lead since July 2026, after joining as frontend developer in August 2025.",
    highlights: [
      "Built and own a 400+ case Playwright regression suite covering order-to-cash and purchase-to-stock",
      "Verify calculations end to end: totals, discounts, tax, invoice balances, credit notes and stock",
      "Test multi-step flows through every status change, plus cross-app journeys via email and a supplier portal",
      "Architected the Next.js 15 dashboard with React Server Components and a reusable component library",
    ],
    tags: ["Playwright", "Next.js", "TypeScript", "Zustand"],
    date: "Aug 2025 – Present",
    location: "Remote (London, UK)",
  },
  {
    title: "Full-stack Developer",
    org: "Freelance & personal projects",
    description: "Built and shipped full-stack apps end to end.",
    highlights: [
      "Draw.app: real-time collaborative drawing over WebSockets, in a Turborepo monorepo",
      "Airbnb clone: MVC app with auth, listings and bookings",
    ],
    tags: ["Next.js", "Express", "WebSocket", "PostgreSQL", "MongoDB"],
    link: { label: "See the projects", url: "/portfolio" },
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
  /** Public copy of the résumé (no phone number). Replace the file to update. */
  resume: "/pranjal-lakra-resume.pdf",
};

export const SITE_URL = "https://www.altherius.in";

/** Portfolio page projects. `featuredProject` gets the large card on top. */
export type Project = {
  title: string;
  year: string;
  summary: string;
  highlights?: string[];
  tags: string[];
  /** Tags drawn solid black (e.g. testing tools), so the QA side stands out. */
  highlightTags?: string[];
  img: string;
  /**
   * Optional looping preview shown instead of `img` (muted, plays while on
   * screen). Files live in public/projects; `poster` is the still for
   * reduced motion and before playback.
   */
  video?: { webm: string; mp4: string; poster: string; label: string };
  /** Small local still for compact previews (the home "latest work" teaser). */
  thumb?: string;
  /** Omit when the demo is no longer hosted; the page says so instead. */
  live?: string;
  /** Text for the `live` button when it isn't a site (default "live site"). */
  liveLabel?: string;
  source?: string;
};

export const featuredProject: Project = {
  title: "Draw.app",
  year: "2025",
  summary:
    "A real-time collaborative whiteboard: sketch on a shared canvas and see everyone else's strokes appear live.",
  highlights: [
    "Turborepo monorepo: a Next.js app, an Express API and a WebSocket server sharing one Prisma + PostgreSQL layer.",
    "114 Playwright tests covering the canvas, the API, auth and accessibility, run in Chromium and Firefox on every push.",
  ],
  tags: [
    "Next.js",
    "TypeScript",
    "WebSockets",
    "Express",
    "PostgreSQL",
    "Prisma",
    "Playwright",
  ],
  highlightTags: ["Playwright"],
  img: "https://res.cloudinary.com/dn0nsms3w/image/upload/v1796666253/intro-v2_ep5n3k.png",
  video: {
    webm: "/projects/draw-app.webm?v=2",
    mp4: "/projects/draw-app.mp4?v=2",
    poster: "/projects/draw-app-poster.webp?v=2",
    label:
      "Screen recording: two people build a colourful launch-plan flow chart together in Draw.app, with live cursors, connected arrows, hatched shapes and a laser pointer.",
  },
  thumb: "/projects/draw-app-thumb.webp",
  live: "https://draw.altherius.in/",
  source: `${CONTACT.github}/mspaint`,
};

/** Project cards under the featured one: the strongest work first. */
export const projects: Project[] = [
  {
    title: "Draw.app test suite",
    year: "2026",
    summary:
      "The 114 Playwright tests behind Draw.app: two people drawing live, the API, auth, and an accessibility audit that found 4 WCAG issues, since fixed. Chromium and Firefox, on every push.",
    tags: ["Playwright", "TypeScript", "axe-core", "GitHub Actions"],
    highlightTags: ["Playwright"],
    img: "/projects/draw-app-tests.webp",
    live: "https://alpranjal28.github.io/mspaint/",
    liveLabel: "test report",
    source: `${CONTACT.github}/mspaint/tree/main/e2e`,
  },
  {
    title: "Food App",
    year: "2024",
    summary:
      "Food ordering with Google sign-in, a cart and checkout, and images stored on Amazon S3.",
    tags: ["Next.js", "MongoDB", "Tailwind CSS", "Amazon S3"],
    img: "https://res.cloudinary.com/dn0nsms3w/image/upload/v1714972797/projects/food-app_fydlxj.png",
    live: "https://food-app.altherius.in/",
    source: `${CONTACT.github}/food-app`,
  },
  {
    title: "3D Portfolio",
    year: "2024",
    summary:
      "An earlier take on this site, with a 3D globe, parallax scrolling and error monitoring.",
    tags: ["Next.js", "TypeScript", "Framer Motion", "Three.js", "Sentry"],
    img: "https://res.cloudinary.com/dn0nsms3w/image/upload/v1751717662/projects/Screenshot_2025-07-05_174402_vvxndk.png",
    live: "https://refresh.altherius.in/",
    source: `${CONTACT.github}/portfolio-refresh`,
  },
];

/**
 * Older learning projects, listed compactly (title, year, summary, links)
 * below the cards. `img`/`tags` are kept for reuse but not shown there.
 */
export const earlierProjects: Project[] = [
  {
    title: "Multistep Form",
    year: "2024",
    summary:
      "A card-style, multi-step form built from small reusable components.",
    tags: ["Next.js", "React", "Tailwind CSS"],
    img: "https://res.cloudinary.com/dn0nsms3w/image/upload/v1751716050/projects/Screenshot_2025-07-05_171620_igtasa.png",
    live: "https://nablasol.altherius.in/",
    source: `${CONTACT.github}/nablasol`,
  },
  {
    title: "Car Showcase",
    year: "2024",
    summary: "Browse and filter car listings pulled live from external APIs.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    img: "https://res.cloudinary.com/dn0nsms3w/image/upload/v1719927625/projects/car-deals.png",
    live: "https://car-deals-ruddy.vercel.app/",
    source: `${CONTACT.github}/car-deals`,
  },
  {
    title: "Airbnb clone",
    year: "2023",
    summary:
      "A listings app in the MVC style: an Express server, MongoDB and server-rendered views.",
    tags: ["Node.js", "Express", "MongoDB", "EJS"],
    img: "https://res.cloudinary.com/dn0nsms3w/image/upload/v1714991378/projects/airlust_new_p2idmx.png",
    source: `${CONTACT.github}/airbnb`,
  },
  {
    title: "Spotify Clone",
    year: "2023",
    summary: "My first project: Spotify's interface rebuilt in plain HTML and CSS.",
    tags: ["HTML", "CSS"],
    img: "https://res.cloudinary.com/dn0nsms3w/image/upload/v1714991241/projects/spotifyclone_ujkoky.png",
    live: "https://spot.altherius.in",
    source: `${CONTACT.github}/spotify-clone`,
  },
];
