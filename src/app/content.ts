// All portfolio copy lives here — edit this file, never the components.
// Rendering may uppercase strings; keep everything mixed-case here.

export const identity = {
  banner: "lrnzo",
  name: "Leander Lorenz B. Lubguban",
  tagline: "software engineer",
  host: "ssh.lrnzo.space",
  sshCommand: "ssh lrnzo.space",
}

export const about = {
  bio: [
    "Hi, I'm Leander Lorenz — a software engineer from Cebu,",
    "Philippines. I'm passionate about software development and",
    "building awesome applications, libraries, and tools.",
    "",
    "I like working end to end: backends, workflow engines, and",
    "terminal UIs like the one you're looking at.",
    "",
    "This portfolio is a TypeScript app rendered by OpenTUI and",
    "served by its own SSH server (ssh2), running in Docker on my",
    "VPS. No browser involved.",
  ],
  skills: [
    "TypeScript / Bun / Node",
    "React / Next.js / NestJS",
    "C# / .NET / ASP.NET Core",
    "Rust",
    "PostgreSQL / MySQL / Redis",
    "Docker / Linux / CI-CD",
  ],
}

export type EducationEntry = {
  school: string
  degree: string
  dates: string
  notes?: string[]
}

export const education: EducationEntry[] = [
  {
    school: "University of Cebu",
    degree: "Bachelor of Science in Computer Science",
    dates: "2022 — 2026",
    notes: ["Magna Cum Laude", "Dean's List 2022 – 2025"],
  },
  {
    school: "Misamis University",
    degree: "STEM — Senior High School (Grades 11–12)",
    dates: "Jun 2020 — May 2022",
  },
]

export type ExperienceEntry = {
  company: string
  role: string
  type?: string
  // Left out on freelance work, on purpose.
  dates?: string
  location?: string
  summary?: string
  bullets: string[]
  skills: string[]
}

// Clients stay anonymous here, as on lrnzo.space: say what the client is, never
// who, and leave out product names and places that would give it away.
export const experience: ExperienceEntry[] = [
  {
    company: "Full Scale",
    role: "Software Engineer",
    type: "Full-time",
    dates: "Jul 2026 — Present",
    location: "Cebu, Philippines · Remote",
    summary:
      "I build and fix features across web and API in a production codebase many developers share, with tests, code review and staged releases.",
    bullets: [],
    skills: ["Web Development"],
  },
  {
    company: "Full Scale",
    role: "Software Engineer Intern",
    type: "Internship",
    dates: "Aug 2025 — Feb 2026",
    location: "Metro Cebu · Remote",
    summary: "Seven months as an intern before joining as an engineer.",
    bullets: [
      "Worked full-stack on features and fixes",
      "Worked in an Agile team, with daily scrums and code review",
    ],
    skills: ["Web Development"],
  },
  {
    company: "Local government",
    role: "Full-Stack Developer",
    type: "Freelance",
    location: "Remote",
    summary:
      "I redesigned the approval workflow behind a local government's building permits. Each step opens for one role, and every move is on record.",
    bullets: [
      "Turned a department-based review into one table of allowed moves, which the API checks on every action",
      "Added accounts with several roles, so one person can cover several steps without several logins",
      "Built features across the ASP.NET Core backend and the React frontend, as part of a small team",
    ],
    skills: ["ASP.NET Core", "EF Core", "SQL Server", "SignalR", "React", "TypeScript"],
  },
  {
    company: "SKLoud",
    role: "Full-Stack Developer",
    location: "Remote",
    summary:
      "A youth civic platform. I built its polls, which hide any group with fewer than five answers.",
    bullets: [
      "Built admin onboarding with email verification, invitation campaigns and the feedback module",
      "Worked across the Nuxt frontend and Laravel backend of a large codebase I didn't start",
      "Reviewed teammates' code",
    ],
    skills: ["Laravel", "MySQL", "Nuxt", "Vue"],
  },
  {
    company: "Diagnostics lab",
    role: "Backend Developer",
    type: "Freelance",
    location: "Remote",
    summary:
      "The backend that carries a diagnostics lab's results to web, mobile and desktop, built in a team of three.",
    bullets: [
      "Built sign-in for every client, including licenses that limit the desktop API to approved installations",
      "Built the desktop app's automatic upload: drop a result into a watched folder and it goes to the cloud",
      "Packaged the backend with Docker and automated its deployment with GitHub Actions",
    ],
    skills: ["NestJS", "PostgreSQL", "Docker", "GitHub Actions", "React Native", "Electron"],
  },
  {
    company: "Water district",
    role: "Full-Stack Developer",
    type: "Freelance",
    location: "Remote",
    summary: "Queueing and appointments across several branches.",
    bullets: [
      "Built backend modules for branches, slot scheduling and analytics, with cron jobs that process queues",
      "Added role-based access control for admin operations",
      "Built admin dashboard views, public pages and QR-code tickets",
    ],
    skills: ["NestJS", "MikroORM", "MySQL", "Redis", "Next.js"],
  },
]

export type Project = {
  name: string
  dates?: string
  url?: string
  tagline: string
  bullets: string[]
  tech: string[]
}

// Same lead projects, in the same order, as the scenes on lrnzo.space; the
// smaller open-source ones follow. The CV prints only the tagline.
export const projects: Project[] = [
  {
    name: "finance_engine",
    tagline:
      "A finance engine that checks every bank statement against its own totals. If a row disagrees, it stops and asks. Used by two people, one of them me.",
    bullets: [
      "Append-only double-entry ledger: a correction is a new entry, never an edit",
      "Claude can read, categorise and log expenses, but can't import statements or set balances",
      "Android app that picks up payment notifications, even offline, and syncs them later",
    ],
    tech: ["Rust", "SQLite", "Kotlin", "MCP"],
  },
  {
    name: "Faculytics 2.0",
    tagline:
      "Turns student feedback in Cebuano, Tagalog and English into sentiment, themes and recommended actions. A team thesis project: I built most of the API, and a teammate trained the sentiment model.",
    bullets: [
      "Large runs outlasted the workers' 90-second limit, so we split them: the API queues the chunks, workers read them, and each one is counted back in",
      "Our research dataset held 12,297 comments",
      "First place in podium and poster presentation, and Best Presenter, at UC CCS Research Congress 2026",
    ],
    tech: ["NestJS", "PostgreSQL", "pgvector", "BullMQ", "Redis", "Python"],
  },
  {
    name: "Cockpit",
    tagline:
      "Starts, stops and watches coding sessions on my computers from a phone. A session shows as up only when it really is.",
    bullets: [
      "A remote that can't be a shell: it knows a fixed set of actions and takes no commands",
      "Each computer dials out to the hub, so it needs no open port",
    ],
    tech: ["Bun", "TypeScript", "tmux", "Tailscale", "React"],
  },
  {
    name: "leettui",
    dates: "May 2026 — Present",
    url: "github.com/y4nder/leettui",
    tagline:
      "Browse, solve and submit LeetCode problems from the terminal, and test your answer offline in six languages.",
    bullets: [
      "Offline tests in Python, JavaScript, TypeScript, Java, C# and Rust, without calling LeetCode",
      "Self-contained release binaries for Linux, macOS and Windows",
      "Solutions kept in Git, with backup and restore through GitHub",
    ],
    tech: ["Bun", "OpenTUI", "React", "SQLite", "Drizzle ORM"],
  },
  {
    name: "ssh_portfolio",
    dates: "Jul 2026 — Present",
    url: "github.com/y4nder/ssh.lrnzo.space",
    tagline: "This thing you're looking at — a TUI portfolio served over SSH.",
    bullets: [
      "SSH server (ssh2) rendering a React app straight to your terminal via OpenTUI",
      "Anonymous auth, per-session React roots, resize handling, Docker deploy with CI",
    ],
    tech: ["OpenTUI", "React", "ssh2", "Bun"],
  },
  {
    name: "ygithub-stats-action",
    dates: "Feb 2026",
    url: "github.com/y4nder/ygithub-stats-action",
    tagline:
      "GitHub Action written in Rust that generates dynamic SVG cards (stats, top languages, contribution history) for profile READMEs, with 8 selectable themes.",
    bullets: ["Packaged as a Dockerized GitHub Action for drop-in reuse in any repo's CI workflow"],
    tech: ["Rust", "Docker", "GitHub Actions"],
  },
  {
    name: "YDotNet",
    dates: "Mar 2025 — Apr 2025",
    url: "github.com/y4nder/YDotNet",
    tagline: "Modular .NET utility library published to NuGet.",
    bullets: [
      "Result-pattern error handling, generic Repository/UnitOfWork implementations, and a NoSQL repository abstraction (e.g. MongoDB)",
      "Each component usable independently or together, reducing boilerplate in typical .NET data-access layers",
    ],
    tech: ["C#", ".NET", "NuGet"],
  },
  {
    name: "Simpletron Computer",
    dates: "Jan 2026",
    url: "github.com/y4nder/simpletron_computer_rust",
    tagline:
      "Rust reimplementation of a Simpletron virtual machine — CPU, memory model, and fetch-decode-execute cycle — extended with a full assembler pipeline.",
    bullets: [
      "Assembler supports mnemonics, labels, and variables",
      "Self-directed exercise in instruction encoding, memory modeling, and idiomatic Rust abstractions",
    ],
    tech: ["Rust"],
  },
]

export type Honor = {
  title: string
  issuer: string
  date: string
  blurb?: string
}

export const honors: Honor[] = [
  {
    title: "UC CCS Research Congress 2026 — 1st Place, Podium Presentation",
    issuer: "University of Cebu College of Computer Studies",
    date: "May 2026",
    blurb:
      "Presented \"Faculytics 2.0: A Data Mining Approach for Feedback Analysis and the Generation of Actionable Insights and Recommendations\"; placed 1st in podium presentation.",
  },
  {
    title: "UC CCS Research Congress 2026 — Best Presenter",
    issuer: "University of Cebu College of Computer Studies",
    date: "May 2026",
    blurb: "Recognized as Best Presenter for \"Faculytics 2.0\".",
  },
  {
    title: "UC CCS Research Congress 2026 — 1st Place, Poster Presentation",
    issuer: "University of Cebu College of Computer Studies",
    date: "May 2026",
    blurb: "Placed 1st in poster presentation for \"Faculytics 2.0\".",
  },
  {
    title: "CCS Days Hackathon Champion (2026)",
    issuer: "University of Cebu College of Computer Studies",
    date: "Apr 2026",
    blurb: "Won 1st place in a hackathon held during CCS Days.",
  },
  {
    title: "12th UC Pre-ICT Congress Hackathon — 3rd Place",
    issuer: "University of Cebu College of Computer Studies",
    date: "Apr 2026",
    blurb: "Placed 3rd in a hackathon held during the University of Cebu Pre-ICT Congress.",
  },
  {
    title: "Hackestate 2025 Hackathon — 2nd Place",
    issuer: "Filipino Homes",
    date: "Apr 2025",
    blurb: "Placed 2nd in Hackestate 2025, a hackathon organized by Filipino Homes.",
  },
  {
    title: "CCS Days Hackathon Champion (2025)",
    issuer: "University of Cebu College of Computer Studies",
    date: "Mar 2025",
    blurb: "Won 1st place in a hackathon held during CCS Days.",
  },
  {
    title: "CCS Days Java Competition Champion",
    issuer: "University of Cebu College of Computer Studies",
    date: "Aug 2024",
    blurb: "Placed 1st in a Java programming competition held during CCS Days.",
  },
  {
    title: "10th UC Pre-ICT Congress — Java Competition Champion",
    issuer: "University of Cebu College of Computer Studies",
    date: "Apr 2024",
    blurb:
      "Placed 1st in a Java programming competition held during the University of Cebu Pre-ICT Congress.",
  },
]

export const contact = {
  email: "lorenzolubguban@gmail.com",
  github: "github.com/y4nder",
  linkedin: "linkedin.com/in/y4nder",
  ssh: "ssh lrnzo.space",
}

// What lands in the clipboard when a contact row is yanked — links paste
// ready-to-open, everything else copies as displayed.
export const contactCopy = {
  email: contact.email,
  github: `https://${contact.github}`,
  linkedin: `https://${contact.linkedin}`,
  ssh: contact.ssh,
}

// Web portfolio URL — the browser version at lrnzo.space
export const portfolioUrl = "https://lrnzo.space"
