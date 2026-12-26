import type { Resume } from "@/types/resume";

export const resumeData: Resume = {
  personalInfo: {
    name: "Koundinya Pidaparthy",
    email: "koundinyapidaparthy@gmail.com",
    phone: "551-229-8660",
    location: "Thousand Oaks, CA",
    linkedin: "linkedin.com/in/koundinyap",
    github: "github.com/koundinyapidaparthy2",
    portfolio: "koundinyapidaparthy.com",
    summary:
      "Software engineer building web products and AI-assisted developer tools with React, TypeScript, Node.js, and cloud platforms. I focus on clear workflows, safe integrations, and results people can review."
  },

  education: [
    {
      id: "edu-1",
      institution: "Pace University",
      degree: "Master of Science",
      field: "Computer Science",
      gpa: "3.95",
      graduationDate: "May 2025",
      location: "New York, NY",
      achievements: [
        "Dean's List — every semester",
        "Graduate Teaching Assistant — Data Structures & Algorithms",
      ],
    },
    {
      id: "edu-2",
      institution: "Lovely Professional University",
      degree: "Bachelor of Technology",
      field: "Computer Science & Engineering",
      graduationDate: "May 2021",
      location: "Phagwara, India",
    },
  ],

  experience: [
    {
      id: "exp-1",
      companyName: "Anchor Operating System",
      role: "Software Engineer",
      location: "Thousand Oaks, CA",
      date: "June 2025 – Present",
      startDate: "June 2025",
      endDate: "Present",
      points: [
        "Architected and shipped core modules of an AI-first operating system layer using Next.js 14 App Router, TypeScript, and React Server Components, reducing time-to-interactive by 38%.",
        "Designed and implemented a real-time collaboration engine using WebSockets and Redis pub/sub, enabling sub-100ms latency for multi-user document editing across distributed sessions.",
        "Built a plugin/extension marketplace infrastructure supporting dynamic module loading via Module Federation, cutting third-party integration time from weeks to days.",
        "Established CI/CD pipelines with GitHub Actions and AWS CDK, automating deployments to ECS Fargate with zero-downtime blue/green releases.",
        "Led the migration of a monolithic REST API to a GraphQL federation layer (Apollo Router + subgraphs), improving query performance by 45% and eliminating N+1 issues.",
        "Mentored two junior engineers through weekly 1:1s, code review culture, and pair programming sessions, accelerating their onboarding by 30%.",
      ],
      technologies: [
        "Next.js 14",
        "TypeScript",
        "React Server Components",
        "WebSockets",
        "Redis",
        "GraphQL",
        "Apollo",
        "AWS CDK",
        "ECS Fargate",
        "GitHub Actions",
      ],
    },
    {
      id: "exp-2",
      companyName: "Anchor Operating System",
      role: "Software Engineer Co-op",
      location: "California (Remote)",
      date: "May 2024 – Sep 2024",
      startDate: "May 2024",
      endDate: "Sep 2024",
      points: [
        "Contributed to the early-stage product by building the core dashboard UI using React, Zustand, and Tailwind CSS, establishing the design-system foundation adopted by the full team.",
        "Implemented OAuth 2.0 authentication flow with NextAuth.js supporting Google and GitHub providers, reducing login friction and improving conversion by 22%.",
        "Developed RESTful API endpoints in Node.js/Express integrated with MongoDB Atlas, powering the user preferences and settings modules.",
        "Wrote unit and integration tests with Jest and React Testing Library, achieving 82% code coverage on critical user-flow components.",
        "Collaborated with the design team to translate Figma prototypes into pixel-perfect, accessible (WCAG 2.1 AA) React components using Framer Motion for micro-interactions.",
      ],
      technologies: [
        "React",
        "Zustand",
        "Tailwind CSS",
        "NextAuth.js",
        "Node.js",
        "Express",
        "MongoDB Atlas",
        "Jest",
        "Framer Motion",
      ],
    },
    {
      id: "exp-3",
      companyName: "Hornblower Group",
      role: "Software Developer",
      location: "Jaipur, India",
      date: "Aug 2022 – Jul 2023",
      startDate: "Aug 2022",
      endDate: "Jul 2023",
      points: [
        "Built and maintained customer-facing ticketing and event management features using React, Redux, and GraphQL, serving over 2 million annual users across ferry and dining experience platforms.",
        "Optimized SQL and MongoDB query patterns, reducing average API response time from 850ms to 210ms for the high-traffic booking service.",
        "Integrated Stripe payment gateway with idempotent transaction handling, processing $5M+ in monthly bookings with a 99.98% success rate.",
        "Developed a seat-selection microservice in Node.js/TypeScript backed by DynamoDB with DynamoDB Streams for real-time availability updates.",
        "Implemented feature flags with LaunchDarkly enabling gradual rollouts to 5% → 100% of users, reducing production incidents by 60%.",
        "Participated in on-call rotation, triaging and resolving P1/P2 incidents for the ticketing platform with an average MTTR of under 25 minutes.",
      ],
      technologies: [
        "React",
        "Redux",
        "GraphQL",
        "Node.js",
        "TypeScript",
        "MongoDB",
        "DynamoDB",
        "Stripe",
        "LaunchDarkly",
        "AWS Lambda",
      ],
    },
    {
      id: "exp-4",
      companyName: "Syscloud Technologies",
      role: "Frontend Software Engineer Intern",
      location: "Hyderabad, India",
      date: "June 2021 – June 2022",
      startDate: "June 2021",
      endDate: "June 2022",
      points: [
        "Developed responsive SaaS dashboard components in React and Material UI for Google Workspace backup and recovery products, improving user task completion rate by 18%.",
        "Built reusable component library with Storybook documentation, standardizing UI patterns across 4 product teams and reducing duplicate code by 35%.",
        "Integrated Google Drive and Gmail APIs to display backup status, quota usage, and restore progress with real-time polling using React Query.",
        "Implemented lazy loading, code splitting, and image optimization strategies, cutting initial bundle size from 1.8MB to 620KB and improving Lighthouse score from 54 to 89.",
        "Collaborated in an Agile/Scrum environment with two-week sprints, participating in daily standups, sprint planning, and retrospectives.",
      ],
      technologies: [
        "React",
        "Material UI",
        "Storybook",
        "React Query",
        "Google Workspace APIs",
        "JavaScript",
        "CSS3",
        "Webpack",
      ],
    },
  ],

  skills: [
    {
      id: "skill-languages",
      title: "Languages",
      skills: [
        "JavaScript (ES2022+)",
        "TypeScript",
        "Python",
        "Java",
        "HTML5",
        "CSS3",
        "SQL",
        "GraphQL",
      ],
    },
    {
      id: "skill-frontend",
      title: "Frontend",
      skills: [
        "React",
        "Next.js",
        "React Native",
        "Redux",
        "Zustand",
        "Framer Motion",
        "Tailwind CSS",
        "Material UI",
        "shadcn/ui",
        "Storybook",
        "Webpack",
        "Vite",
      ],
    },
    {
      id: "skill-backend",
      title: "Backend",
      skills: [
        "Node.js",
        "Express.js",
        "GraphQL (Apollo Server)",
        "REST APIs",
        "WebSockets",
        "NextAuth.js",
        "Prisma",
        "Redis",
      ],
    },
    {
      id: "skill-databases",
      title: "Databases",
      skills: [
        "MongoDB",
        "PostgreSQL",
        "DynamoDB",
        "MySQL",
        "Firebase Firestore",
        "BigTable",
        "Redis",
      ],
    },
    {
      id: "skill-cloud",
      title: "Cloud & DevOps",
      skills: [
        "AWS (EC2, Lambda, S3, DynamoDB, CDK, API Gateway, ECS, IAM)",
        "GCP (GCS, BigTable, Cloud Build, Cloud Run)",
        "GitHub Actions",
        "Docker",
        "Terraform",
        "Vercel",
        "Netlify",
        "CI/CD Pipelines",
      ],
    },
    {
      id: "skill-testing",
      title: "Testing",
      skills: [
        "Jest",
        "React Testing Library",
        "Cypress",
        "Vitest",
        "Playwright",
      ],
    },
    {
      id: "skill-tools",
      title: "Tools & Practices",
      skills: [
        "Git / GitHub",
        "Jira",
        "Figma",
        "Postman",
        "LaunchDarkly",
        "Stripe",
        "Agile / Scrum",
        "Code Review",
        "System Design",
      ],
    },
  ],

  projects: [
    {
      "id": "project-100x",
      "name": "100x",
      "description": "An AI-assisted engineering review demo that turns a public GitHub issue into a reviewable change proposal.",
      "date": "Aug 2026 – Present",
      "stack": [
        "TypeScript",
        "React",
        "Vite",
        "Firebase",
        "Cloudflare Workers",
        "Google Cloud",
        "Vertex AI"
      ],
      "points": [
        "Built a GitHub issue intake and sharing preview so people can inspect context before AI review.",
        "Designed a compact live run view for repository inspection, build checks, and independent diff review.",
        "Shows proposed changes, checks, and changed files for human review; the demo does not push to GitHub."
      ],
      "website": {
        "url": "https://kp-100x-demo.web.app/demo",
        "text": "Live demo"
      },
      "github": "https://github.com/koundinyapidaparthydev/100x"
    },
    {
      "id": "project-codebird",
      "name": "Codebird",
      "description": "Code review and evaluation",
      "date": "Sep 2026 – Present",
      "stack": [
        "Next.js",
        "TypeScript",
        "PostgreSQL",
        "Redis"
      ],
      "points": [
        "Queued reviews in Redis and stored findings in PostgreSQL for later inspection.",
        "Restricted file searches, lint checks and Git diffs to the review workspace.",
        "Matched all 16 must-fix labels across 20 curated examples with no false alarms in the deterministic benchmark."
      ],
      "website": {
        "url": "https://kp-codebird-demo.web.app",
        "text": "Live demo"
      },
      "github": "https://github.com/koundinyapidaparthydev/codebird"
    },
    {
      "id": "project-asklytics",
      "name": "Asklytics",
      "description": "Product analytics Q&A",
      "date": "Sep 2026 – Present",
      "stack": [
        "Python",
        "FastAPI",
        "SQLite",
        "WebAssembly"
      ],
      "points": [
        "Ranked tables and metrics by relevance to each product question.",
        "Ran read-only SQL in the browser and showed the query alongside its results.",
        "Verified 18 questions across 66 phrasings against separate reference queries on synthetic data."
      ],
      "website": {
        "url": "https://kp-asklytics-demo.web.app",
        "text": "Live demo"
      },
      "github": "https://github.com/koundinyapidaparthydev/Asklytics"
    },
    {
      "id": "project-hackerproof",
      "name": "HackerProof",
      "description": "A read-only website evidence review that summarizes a public page and suggests defensive next steps.",
      "date": "Dec 2026 – Present",
      "stack": [
        "React",
        "JavaScript",
        "Firebase",
        "Cloudflare Workers",
        "Cloud Run",
        "Vertex AI"
      ],
      "points": [
        "Captures bounded evidence from a public HTTPS page and shows what the browser collected.",
        "Applies sharing rules and secret checks before a user approves a summary for AI review.",
        "Presents findings for human review; it does not certify a site's security."
      ],
      "website": {
        "url": "https://hacker-proof-7ba1a.web.app/#/live-review",
        "text": "Live demo"
      },
      "github": "https://github.com/koundinyapidaparthydev/hacker-proof-testing"
    },
    {
      "id": "project-voice-support",
      "name": "Voice Support",
      "description": "A document-grounded voice support prototype for guided customer troubleshooting.",
      "date": "Dec 2026 – Present",
      "stack": [
        "React Native",
        "Expo",
        "OpenAI Realtime",
        "WebRTC",
        "PDF"
      ],
      "points": [
        "Supports Markdown and PDF troubleshooting guides, including local PDF text extraction.",
        "Builds a WebRTC voice session flow with optional camera snapshots for visual context.",
        "The web preview is live; real voice sessions need the server-side OpenAI key configured."
      ],
      "website": {
        "url": "https://voice-support-demo.pages.dev",
        "text": "Web preview"
      },
      "github": "",
      "image": ""
    }
  ],
};
