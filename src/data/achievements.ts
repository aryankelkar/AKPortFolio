export interface Achievement {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: "Certifications" | "Hackathons" | "Competitions" | "Academic" | "Milestones";
  description: string;
  credentialId?: string;
  verificationUrl?: string;
  keyTakeaways: string[];
  isVerified: boolean;
  statusNote?: string;
}

export const achievementsData: Achievement[] = [
  {
    id: "cert-forage-swe",
    title: "Software Engineering Job Simulation",
    issuer: "Forage",
    date: "July 2025",
    category: "Certifications",
    description: "Completed practical engineering tasks covering Software Architecture, Security, Programming, Testing, and Agile sprint execution.",
    credentialId: "fgpHgTzq4HXSE9g8A",
    keyTakeaways: [
      "Software architecture design and interface boundary separation",
      "Security best practices and input validation routines",
      "Automated unit testing and agile methodology workflows",
    ],
    isVerified: true,
  },
  {
    id: "hack-janaarogya",
    title: "Smart India Hackathon (SIH) — National Finalist",
    issuer: "Ministry of Education / AICTE Innovation Cell",
    date: "2024",
    category: "Hackathons",
    description: "Architected JanAarogya, an offline-resilient healthcare continuity system with SQLite multi-master sync and bilingual voice triage, selected as National Finalist.",
    keyTakeaways: [
      "Offline-first SQLite local persistence under low-bandwidth constraints",
      "5-second scheduled background delta-sync and conflict resolution",
      "Defended engineering design during 36-hour sprint to industry jury",
    ],
    isVerified: true,
  },
  {
    id: "cert-matlab-equations",
    title: "Solving Nonlinear Equations with MATLAB",
    issuer: "MathWorks",
    date: "July 2025",
    category: "Certifications",
    description: "Self-paced scientific computing certification in numerical analysis, root-finding algorithms, and nonlinear system convergence.",
    credentialId: "MATHWORKS-MATLAB-2025",
    keyTakeaways: [
      "Newton-Raphson and fixed-point iteration convergence proofs",
      "Vectorized Jacobian matrix computations in MATLAB",
      "Error bounding and numerical stability in multivariate optimization",
    ],
    isVerified: true,
  },
  {
    id: "cert-web-dev",
    title: "Web Development for Beginners",
    issuer: "Technical Learning Academy",
    date: "June 2025",
    category: "Certifications",
    description: "Foundational web systems certification covering modern semantic markup, responsive layouts, DOM manipulation, and asynchronous browser APIs.",
    credentialId: "8507747",
    keyTakeaways: [
      "Semantic HTML5 structuring and modern CSS layout models",
      "Client-side DOM events and asynchronous JavaScript pipelines",
      "Responsive viewport design across mobile and desktop form factors",
    ],
    isVerified: true,
  },
  {
    id: "cert-civic-internship",
    title: "Civic Engagement Internship Certification",
    issuer: "Study Waves Bahu-Uddeshiy Sanstha",
    date: "December 2025",
    category: "Milestones",
    description: "Completed civic engagement internship analyzing community infrastructure and educational technology access.",
    credentialId: "SHBS/025/o48",
    keyTakeaways: [
      "Community field analysis and public resource audits",
      "Translating community operational requirements into actionable technical briefs",
    ],
    isVerified: true,
  },
  {
    id: "comp-algos-coding",
    title: "Inter-Collegiate Algorithmic Coding Challenge",
    issuer: "Department of Information Technology, VIT Mumbai",
    date: "2024",
    category: "Competitions",
    description: "Competitive algorithmic programming contest focused on dynamic programming, graph traversal, memory management, and time complexity optimization.",
    keyTakeaways: [
      "Fast algorithmic problem-solving under constrained time limits",
      "Optimization of space and time complexities to avoid timeouts",
      "Rigorous edge case analysis in C and Java",
    ],
    isVerified: true,
  },
  {
    id: "acad-excellence",
    title: "Academic Standing — Department of Information Technology",
    issuer: "Vidyalankar Institute of Technology, Mumbai",
    date: "2024 - Present",
    category: "Academic",
    description: "Consistent academic performance across fundamental computer science subjects including Data Structures, Operating Systems, DBMS, and Computer Networks.",
    keyTakeaways: [
      "Solid theoretical foundations in computer science",
      "Active engagement in departmental seminars and laboratory exercises",
    ],
    isVerified: true,
  },
  {
    id: "milestone-open-source",
    title: "Open Source Contributor & Systems Builder",
    issuer: "GitHub Developer Community",
    date: "2024 - Present",
    category: "Milestones",
    description: "Building in public, maintaining code repositories, writing detailed architectural case studies, and participating in peer code reviews.",
    keyTakeaways: [
      "Git workflow hygiene (branching, semantic commits, PR conventions)",
      "Writing clear technical documentation and reproducible READMEs",
    ],
    isVerified: true,
  },
];
