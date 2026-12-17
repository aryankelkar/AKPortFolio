export interface JourneyMilestone {
  year: string;
  quarterOrMonth?: string;
  title: string;
  organizationOrContext: string;
  category: "Education" | "Project" | "Hackathon" | "Milestone";
  description: string;
  technologiesUsed?: string[];
  link?: string;
  linkLabel?: string;
}

export const journeyData: JourneyMilestone[] = [
  {
    year: "2024 - Present",
    quarterOrMonth: "Late 2024",
    title: "Event Head — 'ALGORHYTHM' & Technical Council",
    organizationOrContext: "Technical Council (Student Council of VIT), Mumbai",
    category: "Milestone",
    description:
      "Selected as Event Head for 'ALGORHYTHM' under the Technical Council (part of Student Council of VIT), steering flagship algorithmic challenges, coding competitions, and technical logistics across collegiate fixtures.",
    technologiesUsed: ["Event Leadership", "Algorithmic Contests", "Technical Operations", "Team Coordination"],
  },
  {
    year: "2024 - Present",
    quarterOrMonth: "Autumn 2024",
    title: "MumbaFlow — Urban Transit Optimization & CSA Engine",
    organizationOrContext: "Multimodal Transit Simulation",
    category: "Project",
    description:
      "Engineered MumbaFlow to model multimodal public transit in Mumbai. Leveraged the Connection Scan Algorithm (CSA) to scan 114,070 elementary transit connections and formulated Google OR-Tools SCIP MILP feeder bus route interventions.",
    technologiesUsed: ["Python", "FastAPI", "OR-Tools SCIP", "OpenStreetMap", "GeoPandas", "Parquet"],
    link: "/work/mumbaflow",
    linkLabel: "View Case Study",
  },
  {
    year: "2024 - Present",
    quarterOrMonth: "Mid 2024",
    title: "Creatives Team — ITSA",
    organizationOrContext: "Information Technology Student Association (ITSA), VIT Mumbai",
    category: "Milestone",
    description:
      "Active member of the Creatives Team at ITSA, shaping visual communication, symposium branding, and digital collateral for the Department of Information Technology at Vidyalankar Institute of Technology.",
    technologiesUsed: ["Brand Identity", "Visual Media", "Digital Design", "UI/UX"],
  },
  {
    year: "2024",
    quarterOrMonth: "Summer 2024",
    title: "JanAarogya — Offline-Resilient Health Platform",
    organizationOrContext: "Smart India Hackathon (SIH) National Finalist",
    category: "Hackathon",
    description:
      "Architected JanAarogya, an offline-resilient healthcare continuity platform for rural primary health centers. Engineered multi-master SQLite synchronization and bilingual voice triage under severe bandwidth constraints.",
    technologiesUsed: ["React Native", "Expo", "SQLite", "Node.js", "Express", "PostgreSQL"],
    link: "/work/janaarogya",
    linkLabel: "View Case Study",
  },
  {
    year: "2024",
    quarterOrMonth: "Mid 2024",
    title: "EKLAVYA — Zero-Trust Scholarship Audit & DBT Ledger",
    organizationOrContext: "Collegiate SIH Prototype Initiative",
    category: "Project",
    description:
      "Developed a 4-tier zero-trust scholarship audit system with FastAPI, Supabase Row-Level Security, and automated eligibility rule validation passing 457 strict pytest test suites.",
    technologiesUsed: ["FastAPI", "Python", "Supabase PostgreSQL", "Pytest", "Docker"],
    link: "/work/eklavya",
    linkLabel: "View Case Study",
  },
  {
    year: "2024 - Present",
    quarterOrMonth: "Autumn 2024",
    title: "B.Tech in Information Technology",
    organizationOrContext: "Vidyalankar Institute of Technology (VIT), Mumbai",
    category: "Education",
    description:
      "Pursuing Bachelor of Technology in Information Technology. Core coursework in Data Structures & Algorithms, Operating Systems, Database Management Systems, Computer Networks, and Software Engineering.",
    technologiesUsed: ["C", "Java", "Python", "Data Structures", "DBMS", "Operating Systems"],
  },
];
