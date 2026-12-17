export interface EngineeringDecision {
  decision: string;
  rationale: string;
  alternativeConsidered: string;
}

export interface ChallengeSolution {
  challenge: string;
  solution: string;
}

export interface MetricItem {
  metric: string;
  value: string;
  context: string;
}

export interface CaseStudy {
  problemStatement: string;
  objectives: string[];
  myContribution: string[];
  architecture: {
    overview: string;
    frontend: string;
    backend: string;
    database: string;
    infrastructure?: string;
  };
  engineeringDecisions: EngineeringDecision[];
  challengesAndSolutions: ChallengeSolution[];
  resultsAndMetrics: MetricItem[];
  limitations: string[];
  futureImprovements: string[];
}

export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  tagline: string;
  category: "Full Stack Web" | "AI & Machine Learning" | "Civic Tech" | "Systems & Algorithms";
  role: string;
  timeline: string;
  teamSize: string;
  status:
    | "Completed Prototype"
    | "Active Development"
    | "Hackathon Finalist"
    | "Hackathon Project"
    | "Academic Project";
  featured: boolean;
  featuredOrder?: number;
  summary: string;
  technologies: string[];
  githubUrl?: string;
  demoUrl?: string;
  caseStudy: CaseStudy;
}

export const projectsData: Project[] = [
  {
    slug: "mumbaflow",
    title: "MumbaFlow",
    subtitle: "Urban Mobility Digital Twin & Constrained Transit Optimizer",
    tagline: "Evaluating public transport equity across Mumbai with timetable-exact Connection Scan routing and Google OR-Tools optimization.",
    category: "Systems & Algorithms",
    role: "System Architect & Algorithms Developer",
    timeline: "2024 - Present",
    teamSize: "Individual / Systems Project",
    status: "Completed Prototype",
    featured: true,
    featuredOrder: 1,
    summary:
      "A digital twin and transit optimization engine for the Bandra East – BKC – Kurla West corridor in Mumbai. Scans 114,070 elementary transit connections (scheduled vehicle departure-to-arrival segments across 206 stops) via the Connection Scan Algorithm (CSA) with a 120-second transfer buffer, evaluates 15/30/45-minute cumulative opportunity accessibility, and solves Mixed-Integer Linear Programming (MILP) with Google OR-Tools SCIP under hard fleet and budget ceilings.",
    technologies: [
      "Python",
      "FastAPI",
      "Next.js",
      "TypeScript",
      "Google OR-Tools",
      "MapLibre GL",
      "GTFS",
      "Tailwind CSS",
    ],
    githubUrl: "https://github.com/aryankelkar/MumbaDFlow",
    caseStudy: {
      problemStatement:
        "High-density commercial centers like BKC experience extreme peak-hour transit congestion and stark spatial inequality from surrounding residential areas like Kurla and Bandra East. Transit planning often relies on static distance estimates rather than timetable-exact connection scanning and mathematically proven fleet allocation.",
      objectives: [
        "Implement timetable-exact multi-modal routing across 114,000+ daily transit connections.",
        "Model spatial equity using the Travel Time Disparity Ratio (TTDR) and 15-minute opportunity gaps across 60 spatial demand cells and 8 employment hubs.",
        "Solve budget-constrained service interventions (frequency boosts, feeder routes, stop relocations) using mathematical optimization.",
      ],
      myContribution: [
        "Implemented the Connection Scan Algorithm (CSA) in Python with enforced 120-second transfer penalties.",
        "Engineered the Google OR-Tools SCIP solver formulation with budget and vehicle fleet constraints.",
        "Built the Next.js App Router client with MapLibre GL JS vector layers displaying accessibility isochrones.",
      ],
      architecture: {
        overview:
          "Full-stack architecture decoupling the analytical routing and optimization engine (FastAPI) from an interactive geospatial explorer (Next.js & MapLibre GL).",
        frontend: "Next.js App Router, TypeScript, Tailwind CSS, MapLibre GL vector tiles with dynamic scenario comparison sliders.",
        backend: "FastAPI REST service (`/api/v1`) running CSA timetable route queries and OR-Tools MILP optimization.",
        database: "Parquet preprocessed GTFS spatial data files, OpenStreetMap network graphs, and analytical scenario caches.",
        infrastructure: "Docker containerized microservice with automated test suites verifying post-solve constraint feasibility.",
      },
      engineeringDecisions: [
        {
          decision: "Connection Scan Algorithm (CSA) over Dijkstra for transit schedules",
          rationale: "CSA sorts connections chronologically and scans linearly in memory, avoiding priority-queue overhead when querying tens of thousands of scheduled bus runs.",
          alternativeConsidered: "Time-expanded Dijkstra, which suffered exponential memory scaling on dense multi-route networks.",
        },
        {
          decision: "Google OR-Tools with SCIP solver for intervention allocation",
          rationale: "Guarantees mathematically verified Pareto-optimal fleet allocation under hard monetary and vehicle availability constraints.",
          alternativeConsidered: "Heuristic genetic algorithms, which produced non-deterministic and suboptimal allocations across trial runs.",
        },
      ],
      challengesAndSolutions: [
        {
          challenge: "Preventing unrealistic transit itineraries with zero transfer margins.",
          solution: "Enforced a strict 120-second minimum transfer buffer between connecting trips in the CSA scan loop.",
        },
        {
          challenge: "Rendering dense multi-layer transit isochrones smoothly on client maps.",
          solution: "Pre-computed spatial opportunity indices into vector GeoJSON cells loaded asynchronously via MapLibre GL.",
        },
      ],
      resultsAndMetrics: [
        {
          metric: "Elementary Transit Connections",
          value: "114,070",
          context: "Precomputed scheduled departure-to-arrival segments across 206 stops scanned via Connection Scan Algorithm (CSA).",
        },
        {
          metric: "Spatial Demand Coverage",
          value: "60 Cells / 8 Hubs",
          context: "480 Origin-Destination pairs evaluated for 15, 30, and 45-minute cumulative reach.",
        },
        {
          metric: "Analytical Test Suite",
          value: "48 Passed",
          context: "Unit and integration tests validating routing consistency and solver constraints.",
        },
      ],
      limitations: [
        "Baseline routing uses static GTFS timetables; live vehicle GPS is not yet ingested into real-time feeds.",
        "Pedestrian walking speeds are assumed at an average constant 4.5 km/h across road links.",
      ],
      futureImprovements: [
        "Live GTFS-RT protocol ingestion for real-time delay re-computation.",
        "Multi-modal fare integration factoring auto-rickshaw and suburban rail costs.",
      ],
    },
  },
  {
    slug: "eklavya",
    title: "EKLAVYA",
    subtitle: "Unified Tribal Scholarship & DBT Governance Platform",
    tagline: "Empowering Scheduled Tribe scholars through instant eligibility verification and multi-tier institutional anti-fraud workflows.",
    category: "Civic Tech",
    role: "Backend & Systems Security Architect",
    timeline: "2024",
    teamSize: "Smart India Hackathon Team",
    status: "Hackathon Finalist",
    featured: true,
    featuredOrder: 2,
    summary:
      "A flagship digital governance platform designed for the Ministry of Tribal Affairs (MoTA). Features a Universal Scholarship Passport™, multi-tier anti-fraud scrutiny workflow (Institute → District → State → Ministry), component-level Direct Benefit Transfer (DBT) ledger tracking, and an extensive FastAPI backend backed by 457 passing tests.",
    technologies: [
      "FastAPI",
      "Python",
      "React Native",
      "Expo",
      "TypeScript",
      "PostgreSQL",
      "Supabase",
      "Pytest",
    ],
    githubUrl: "https://github.com/aryankelkar/EKLAVYA",
    caseStudy: {
      problemStatement:
        "Scheduled Tribe (ST) students in remote regions face repetitive manual document re-submissions across disparate state portals, prolonged verification bottlenecks, and opaque disbursement breakdowns where tuition and maintenance allowances cannot be tracked.",
      objectives: [
        "Create a reusable Universal Scholarship Passport™ storing verified document credentials.",
        "Implement a multi-tier anti-fraud scrutiny workflow with strict state machine validation.",
        "Provide component-level financial ledger tracking for Direct Benefit Transfer (DBT) entitlements.",
      ],
      myContribution: [
        "Architected the FastAPI backend with Pydantic v2 schemas and comprehensive RBAC authorization.",
        "Wrote and maintained 457 unit and integration tests covering role boundaries and financial idempotency.",
        "Configured PostgreSQL Row-Level Security (RLS) policies isolating student dossiers and officer queues.",
      ],
      architecture: {
        overview:
          "Multi-role institutional governance architecture with client applications (mobile & web) communicating with a hardened FastAPI backend and Supabase PostgreSQL persistence.",
        frontend: "React Native / Expo mobile interface with TypeScript, accessible high-contrast form controls, and document dossier previews.",
        backend: "FastAPI 0.110+ service with strict state machine lifecycle guards and audit logging.",
        database: "PostgreSQL on Supabase with Row Level Security (RLS) enforcing student and officer data boundaries.",
        infrastructure: "Continuous test automation with pytest; idempotent database migration scripts.",
      },
      engineeringDecisions: [
        {
          decision: "Component-level financial breakdown over lump-sum allocation",
          rationale: "Separates tuition fees payable to institutes from monthly student maintenance allowances, eliminating disbursement confusion.",
          alternativeConsidered: "Single total stipend record, which caused verification delays when tuition amounts were queried by colleges.",
        },
        {
          decision: "Strict database state machine transitions for application states",
          rationale: "Guarantees an application cannot jump directly from submission to disbursement without passing institute, district, and state scrutiny.",
          alternativeConsidered: "Loose boolean flags in application tables, which caused edge-case status desynchronization in early prototypes.",
        },
      ],
      challengesAndSolutions: [
        {
          challenge: "Preventing cross-role permission escalation between student and scrutiny officer accounts.",
          solution: "Implemented JWT claims verification paired with database-enforced PostgreSQL Row-Level Security policies.",
        },
        {
          challenge: "Supporting diverse criteria across 5 national scholarship schemes (Pre-Matric, Post-Matric, Top Class, NOS, NFST).",
          solution: "Engineered composable predicate rules in Python that evaluate candidate profiles against scheme schemas independently.",
        },
      ],
      resultsAndMetrics: [
        {
          metric: "Backend Test Coverage",
          value: "457 Passed",
          context: "Comprehensive pytest suite testing schemas, RBAC, state transitions, and recovery workflows.",
        },
        {
          metric: "Schemes Supported",
          value: "5 Centrally Sponsored",
          context: "Pre-Matric, Post-Matric, Top Class Education, National Overseas Scholarship, and NFST.",
        },
        {
          metric: "Verification Stages",
          value: "4-Tier Scrutiny",
          context: "Institute Nodal Officer → District Welfare Officer → State Department → Ministry Sanction.",
        },
      ],
      limitations: [
        "Direct core banking integration is simulated in sandbox mode; production rollout requires formal PFMS/NIC authorization.",
        "Biometric thumbprint verification relies on external Aadhaar hardware bridges.",
      ],
      futureImprovements: [
        "Direct DigiLocker API integration for automated cryptographic certificate verification.",
        "Real-time SMS notification gateways for students without persistent smartphone internet.",
      ],
    },
  },
  {
    slug: "janaarogya",
    title: "JanAarogya",
    subtitle: "Offline-First Rural Healthcare Continuity Protocol",
    tagline: "Empowering frontline health workers in zero-reception clinics with embedded SQLite, 5-second background sync, and audio guidance.",
    category: "Full Stack Web",
    role: "Mobile Architect & Sync Protocol Developer",
    timeline: "2024",
    teamSize: "Smart India Hackathon Team",
    status: "Hackathon Project",
    featured: true,
    featuredOrder: 3,
    summary:
      "A rural healthcare continuity platform engineered for ASHA workers and Primary Health Centers (PHCs) in zero-connectivity field areas. Features on-device SQLite storage (`expo-sqlite`), 5-second delta background synchronization to Supabase, capacity-aware hospital referral routing, and Text-to-Speech audio guidance in regional languages.",
    technologies: [
      "React Native",
      "Expo",
      "SQLite",
      "Supabase",
      "TypeScript",
      "i18next",
      "Text-to-Speech",
      "Zustand",
    ],
    githubUrl: "https://github.com/aryankelkar/JanAarogya",
    caseStudy: {
      problemStatement:
        "Frontline ASHA workers and rural clinicians operate in remote tribal villages with intermittent or non-existent mobile connectivity. Cloud-dependent applications freeze in the field, resulting in lost maternal diagnostic histories, missed child immunization schedules, and uncoordinated emergency referrals.",
      objectives: [
        "Build a resilient offline-first mobile client capable of full clinical data entry without network access.",
        "Implement automatic background delta synchronization with transaction conflict resolution upon network reconnect.",
        "Provide multilingual support and Text-to-Speech (TTS) prompts to assist community health workers.",
      ],
      myContribution: [
        "Engineered the local transactional SQLite schema (`expo-sqlite`) for patients, visits, vitals, and vaccines.",
        "Designed the 5-second delta sync engine using monotonic timestamps and last-write-wins resolution.",
        "Integrated the Text-to-Speech (TTS) audio engine using `expo-speech` with dual Hindi/English localization.",
      ],
      architecture: {
        overview:
          "Offline-first mobile application architecture with on-device SQLite persistence, Zustand state stores, and an asynchronous synchronization protocol targeting Supabase PostgreSQL.",
        frontend: "React Native 0.81 with Expo 54, TypeScript, safe-area responsive layouts, and multi-role bottom tab navigation.",
        backend: "Supabase cloud database with REST and WebSocket real-time subscription channels.",
        database: "On-device SQLite database replicating cloud schema contracts with monotonic sync transaction logs.",
        infrastructure: "Expo build ecosystem with automated TypeScript compilation checks and offline device tests.",
      },
      engineeringDecisions: [
        {
          decision: "On-device SQLite via expo-sqlite instead of plain key-value storage",
          rationale: "Relational queries and foreign key constraints ensure clinical records (patients, visits, prescriptions) maintain strict referential integrity offline.",
          alternativeConsidered: "AsyncStorage JSON dumps, which led to corrupted relational pointers during partial writes.",
        },
        {
          decision: "Monotonic change timestamps for background sync queue",
          rationale: "Allows field workers to queue dozens of patient records offline and synchronize them deterministically when connectivity is restored.",
          alternativeConsidered: "Full database overwrite, which caused severe data collision when multiple workers updated patient records.",
        },
      ],
      challengesAndSolutions: [
        {
          challenge: "Supporting low-literacy field workers during urgent symptom entry.",
          solution: "Integrated Text-to-Speech prompts using `expo-speech` alongside bilingual Hindi/English interfaces powered by `i18next`.",
        },
        {
          challenge: "Preventing referral congestion at over-capacity district hospitals.",
          solution: "Constructed a capacity-aware referral engine ranking facilities by available bed telemetry and specialty doctors.",
        },
      ],
      resultsAndMetrics: [
        {
          metric: "Delta Sync Time",
          value: "< 5 Seconds",
          context: "Batch synchronizing pending diagnostic records upon cellular or Wi-Fi reconnection.",
        },
        {
          metric: "Offline Operations",
          value: "100% Functional",
          context: "Patient intake, maternal risk triage, and vaccine schedules operate with zero network reception.",
        },
        {
          metric: "Languages Supported",
          value: "Hindi & English",
          context: "Bilingual interface with regional audio prompts via Text-to-Speech.",
        },
      ],
      limitations: [
        "High-resolution diagnostic image uploads are deferred until stable high-speed connectivity is detected.",
        "Offline biometric fingerprint authentication requires certified external scanner peripherals.",
      ],
      futureImprovements: [
        "On-device symptom classification using TensorFlow Lite / ONNX Web models.",
        "Mesh Bluetooth peer-to-peer record transfer between health workers without any cell towers.",
      ],
    },
  },
  {
    slug: "campusplay",
    title: "CampusPlay",
    subtitle: "Collegiate Sports Ground Booking & Real-Time Coordination",
    tagline: "Streamlining campus sports facility access with multi-step reservation wizards, admin approvals, and live WebSocket broadcasts.",
    category: "Full Stack Web",
    role: "Full Stack Developer",
    timeline: "2024",
    teamSize: "2 Members",
    status: "Completed Prototype",
    featured: false,
    summary:
      "A full-stack sports facility reservation platform engineered for college campuses. Features student authentication restricted to `@vit.edu.in` credentials, a multi-step booking wizard with pre-submission confirmation modals, real-time court availability updates via Socket.io, and a live Render cloud backend deployment.",
    technologies: [
      "Next.js",
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Socket.io",
      "Tailwind CSS",
    ],
    githubUrl: "https://github.com/aryankelkar/CampusPLAY",
    demoUrl: "https://campusplay-4g0z.onrender.com",
    caseStudy: {
      problemStatement:
        "College athletic facilities suffer from fragmented scheduling, booking clashes between sports teams, and disputes over ground availability due to manual paper registers and informal chat coordination.",
      objectives: [
        "Unify campus sports ground bookings under institutional email authentication (@vit.edu.in).",
        "Deliver instant live booking status updates using WebSockets.",
        "Provide facility administrators with a unified approval, rejection, and audit dashboard.",
      ],
      myContribution: [
        "Built the Next.js 14 frontend booking wizard with slot availability visual indicators.",
        "Engineered the Socket.io real-time broadcast integration synchronizing client UI with admin approvals.",
        "Implemented JWT authentication in HttpOnly cookies with institutional roll-number validation.",
      ],
      architecture: {
        overview: "Client-server architecture with Next.js frontend, Express API backend, MongoDB document store, and bidirectional Socket.io events.",
        frontend: "Next.js 14, TypeScript, Tailwind CSS, responsive mobile modal workflows.",
        backend: "Node.js and Express REST endpoints with Mongoose ORM and Socket.io server gateway.",
        database: "MongoDB Atlas cluster with indexes on ground names, booking dates, and timeslots.",
        infrastructure: "Backend deployed on Render with live health check endpoints; MongoDB cloud cluster.",
      },
      engineeringDecisions: [
        {
          decision: "Socket.io for booking approval broadcasting",
          rationale: "Enables students to see ground availability and status changes immediately without manually polling the server.",
          alternativeConsidered: "Periodic REST polling, which caused unnecessary database queries and delayed status reflection.",
        },
      ],
      challengesAndSolutions: [
        {
          challenge: "Preventing double-booking of identical sports courts during concurrent student submissions.",
          solution: "Implemented compound unique indexing on ground identifier, date, and timeslot in MongoDB.",
        },
      ],
      resultsAndMetrics: [
        {
          metric: "Real-Time Update Latency",
          value: "< 100ms",
          context: "Socket event propagation from admin approval to student screen update.",
        },
        {
          metric: "Backend Health Check",
          value: "Live & Deployed",
          context: "Active Render microservice connected to MongoDB Atlas cloud.",
        },
      ],
      limitations: [
        "Tournament bracket creation is currently handled through external scheduled matches.",
      ],
      futureImprovements: [
        "Automated equipment checkout tracking with student ID barcode scanning.",
      ],
    },
  },
  {
    slug: "cloud-exam-system",
    title: "Cloud Exam System",
    subtitle: "Enterprise Examination & BigQuery Analytics Platform",
    tagline: "Scalable exam proctoring with automated Firebase Cloud Function event streaming into Google Cloud BigQuery.",
    category: "Full Stack Web",
    role: "Full Stack & Cloud Pipeline Developer",
    timeline: "2024",
    teamSize: "CDAC Project",
    status: "Academic Project",
    featured: false,
    summary:
      "A cloud-based examination and proctoring analytics platform built in collaboration with CDAC. Features React 18, Material UI, Firebase Auth and Firestore for real-time exam delivery, paired with Google Cloud Functions streaming student results and audit events directly into Google BigQuery with scheduled 6-hour metric cache refreshes.",
    technologies: [
      "React",
      "Material-UI",
      "Firebase",
      "Firestore",
      "Google Cloud Platform",
      "BigQuery",
      "Cloud Functions",
      "Recharts",
    ],
    githubUrl: "https://github.com/aryankelkar/CloudExamSystem",
    caseStudy: {
      problemStatement:
        "High-stakes online examinations generate intense concurrent write traffic during student submission bursts. Operational transactional databases struggle to perform real-time analytical aggregations on question difficulty and proctoring integrity without degrading response times.",
      objectives: [
        "Provide a secure, timed examination interface for students with auto-saving answers.",
        "Stream exam results and proctoring audit events into BigQuery for high-scale analytical queries.",
        "Implement a scheduled cache refresh function ensuring sub-second analytics dashboard rendering.",
      ],
      myContribution: [
        "Developed the React exam delivery UI with timed section transitions and question navigation.",
        "Configured Firebase Cloud Functions for BigQuery streaming inserts (`syncResultToBigQuery`).",
        "Authored analytical SQL queries in BigQuery for score distribution and question pass-rates.",
      ],
      architecture: {
        overview: "Decoupled cloud architecture separating the operational Firestore database from the BigQuery analytics warehouse via event-driven Cloud Functions.",
        frontend: "React 18, Material UI components, Recharts visualizations, and client-side exam timer guards.",
        backend: "Firebase Cloud Functions listening to Firestore `onCreate` document triggers.",
        database: "Google Cloud Firestore (operational) + Google Cloud BigQuery (analytics data warehouse).",
        infrastructure: "Google Cloud Platform serverless ecosystem with scheduled Cloud Scheduler triggers.",
      },
      engineeringDecisions: [
        {
          decision: "Streaming Firestore events to BigQuery rather than running analytics on Firestore",
          rationale: "Prevents high read-cost and document scan limits on Firestore when aggregating tens of thousands of student response records.",
          alternativeConsidered: "Client-side collection scanning, which was slow, expensive, and insecure.",
        },
      ],
      challengesAndSolutions: [
        {
          challenge: "Keeping faculty analytics dashboards fast without running costly BigQuery scans on every page load.",
          solution: "Implemented a 6-hour scheduled Cloud Function that caches computed statistical metrics into a single Firestore document.",
        },
      ],
      resultsAndMetrics: [
        {
          metric: "BigQuery Ingestion Latency",
          value: "< 1.5s",
          context: "From student exam submission in Firestore to analytical availability in BigQuery.",
        },
        {
          metric: "Dashboard Query Speed",
          value: "< 250ms",
          context: "Served from pre-aggregated analytics cache document in Firestore.",
        },
      ],
      limitations: [
        "Automated webcam proctoring flags require periodic manual faculty review.",
      ],
      futureImprovements: [
        "Real-time Looker Studio dashboard embeds with live streaming connectors.",
      ],
    },
  },
  {
    slug: "3d-maze",
    title: "3D Maze",
    subtitle: "Procedural WebGL 3D Maze Engine & WebXR Traversal",
    tagline: "True 3D spatial navigation powered by Wilson's loop-erased random-walk maze generation and WebXR virtual reality.",
    category: "Systems & Algorithms",
    role: "Graphics & Engine Developer",
    timeline: "2023 - 2024",
    teamSize: "Individual Graphics Project",
    status: "Completed Prototype",
    featured: false,
    summary:
      "A fully three-dimensional first-person maze engine built with Three.js. Generates genuine 3D labyrinths with corridors moving up, down, left, and right using Wilson's loop-erased random-walk algorithm. Features 6-direction collision detection, InstancedMesh wall rendering, dynamic exit compass orienteering, and WebXR VR support.",
    technologies: [
      "Three.js",
      "WebGL",
      "WebXR",
      "JavaScript",
      "GLTF/GLB",
      "InstancedMesh",
      "PWA",
    ],
    githubUrl: "https://github.com/aryankelkar/3d-maze",
    caseStudy: {
      problemStatement:
        "Traditional digital maze games are restricted to 2D planar grids. Generating a fully three-dimensional, navigable maze with proper 6-degree corridor connectivity, collision bounds, spatial orientation, and performant WebGL rendering poses significant mathematical and graphics challenges.",
      objectives: [
        "Generate random 3D mazes using Wilson's loop-erased algorithm with exit bias heuristics.",
        "Implement first-person navigation in all six spatial directions including vertical climbs.",
        "Support WebXR virtual reality headsets and mobile touch devices with high frame-rate rendering.",
      ],
      myContribution: [
        "Implemented the Wilson's 3D maze generation algorithm with directional corridor carving in JavaScript.",
        "Optimized geometry rendering using Three.js `InstancedMesh` for thousands of wall segments.",
        "Integrated WebXR session managers supporting both controller locomotion and gaze-based navigation.",
      ],
      architecture: {
        overview: "Modular browser-based graphics engine separating procedural generation, physics/collision bounds, and Three.js WebGL scene graph rendering.",
        frontend: "Vanilla JavaScript ES modules, HTML5 Canvas, WebGL, WebXR Device API, Service Worker PWA.",
        backend: "Static HTTP asset serving with GLTF/GLB binary model loading.",
        database: "Client-side localStorage for personal best completion times and maze dimensions.",
        infrastructure: "Zero-dependency static client deployable to any edge CDN.",
      },
      engineeringDecisions: [
        {
          decision: "Wilson's loop-erased random walk over simple DFS/Prim algorithms",
          rationale: "Wilson's algorithm generates uniform spanning trees with zero topological bias, producing mazes with long winding corridors rather than short trivial branches.",
          alternativeConsidered: "Randomized Depth-First Search, which created repetitive long corridors with predictable outer wall hugging.",
        },
        {
          decision: "InstancedMesh for wall rendering",
          rationale: "Reduced draw calls from thousands of individual meshes down to a single draw call per material, maintaining solid 60 FPS.",
          alternativeConsidered: "Individual THREE.Mesh objects, which caused severe frame drops when maze dimensions exceeded 8x8x8.",
        },
      ],
      challengesAndSolutions: [
        {
          challenge: "Preventing player disorientation in pitch-black 3D corridors with no horizon.",
          solution: "Constructed a dynamic 3D compass in the HUD (`compassManagager.js`) that continuously calculates the Euler angle vector toward the exit.",
        },
      ],
      resultsAndMetrics: [
        {
          metric: "Rendering Frame Rate",
          value: "60 FPS",
          context: "Consistent performance across desktop and mobile devices via InstancedMesh optimizations.",
        },
        {
          metric: "Configurable Maze Scales",
          value: "2 to 12 Dimensions",
          context: "Dynamic lattice generator supporting up to 1,728 spatial corridor cubes.",
        },
      ],
      limitations: [
        "Requires WebGL-enabled hardware; software rendering fallback is not supported.",
      ],
      futureImprovements: [
        "Multiplayer spatial audio and shared maze traversal over WebRTC data channels.",
      ],
    },
  },
  {
    slug: "ai-sarthi",
    title: "AI Sarthi",
    subtitle: "Domain Small Language Model & Health Intelligence Retrieval",
    tagline: "Fine-tuned Qwen3-1.7B with 4-bit QLoRA to deliver grounded public health data retrieval and verified government schemes.",
    category: "AI & Machine Learning",
    role: "ML Engineer & Full Stack Integrator",
    timeline: "2024",
    teamSize: "Individual AI Project",
    status: "Completed Prototype",
    featured: false,
    summary:
      "A domain-specific healthcare information assistant combining multi-factor retrieval over Indian public health datasets with a QLoRA fine-tuned Qwen3-1.7B Small Language Model (SLM). Features 4-bit double quantization, state/district entity extraction, verified government schemes integration (PM-JAY), and a dual-mode React dashboard.",
    technologies: [
      "Python",
      "FastAPI",
      "Qwen3-1.7B",
      "QLoRA",
      "PEFT",
      "PyTorch",
      "React",
      "TypeScript",
      "Recharts",
    ],
    githubUrl: "https://github.com/aryankelkar/ai-sarthi",
    caseStudy: {
      problemStatement:
        "General-purpose frontier LLMs hallucinate localized public healthcare statistics and scheme eligibility rules, while resource-constrained regional clinics cannot afford expensive GPU cluster inferencing.",
      objectives: [
        "Fine-tune a lightweight 1.7B parameter Small Language Model on Indian health indicators using QLoRA.",
        "Implement a grounded retrieval pipeline detecting geographic state/district entities from user queries.",
        "Deliver a graceful fallback interface supporting both live AI generation and dataset-only retrieval modes.",
      ],
      myContribution: [
        "Fine-tuned the Qwen3-1.7B base model using PEFT/QLoRA in 4-bit NF4 double quantization.",
        "Built the FastAPI retrieval endpoints with automated district/state entity extraction from query text.",
        "Engineered the React/TypeScript frontend with dynamic mode telemetry (Live AI vs. Dataset Only vs. Demo).",
      ],
      architecture: {
        overview: "Lightweight domain RAG architecture pairing a FastAPI inference backend with a React dashboard and local QLoRA model weights.",
        frontend: "React, TypeScript, Tailwind CSS, Recharts for health indicator trends, Lucide icons.",
        backend: "Python 3.10+ FastAPI microservice using Hugging Face Transformers, PEFT, and Pandas.",
        database: "Structured CSV public health datastore (`healthcare_master_final_v3.csv`) and JSON verified schemes repository.",
        infrastructure: "Deployable as a local microservice or cloud inference container via Hugging Face Spaces.",
      },
      engineeringDecisions: [
        {
          decision: "4-bit QLoRA fine-tuning on Qwen3-1.7B over full-parameter fine-tuning",
          rationale: "Reduced VRAM consumption to under 6 GB during training, enabling local execution on consumer GPUs without losing instruction-following fidelity.",
          alternativeConsidered: "7B parameter base model, which required unavailable enterprise VRAM hardware and produced high inference latency.",
        },
        {
          decision: "Graceful dataset-only fallback when GPU is absent",
          rationale: "If `LOAD_MODEL=0` or hardware lacks CUDA, the system continues serving verified data rows and scheme info instead of crashing.",
          alternativeConsidered: "Strict model-only dependence, which rendered the application unusable on standard CPU-only developer machines.",
        },
      ],
      challengesAndSolutions: [
        {
          challenge: "Preventing false medical advice and fabricated healthcare statistics.",
          solution: "Enforced strict retrieval-augmented prompt templates where the model only answers from verified CSV indicator rows and official schemes.",
        },
      ],
      resultsAndMetrics: [
        {
          metric: "Model Parameter Size",
          value: "1.7 Billion",
          context: "Qwen3-1.7B base model with lightweight PEFT QLoRA adapter weights.",
        },
        {
          metric: "Quantization Precision",
          value: "4-bit NF4",
          context: "Double quantization with fp16 compute precision for sub-second inference.",
        },
        {
          metric: "Test Suite Coverage",
          value: "Pytest Suite Passing",
          context: "Unit tests verifying query entity parsing, API responses, and fallback handling.",
        },
      ],
      limitations: [
        "The system is strictly an informational data retrieval utility and does not provide clinical diagnostic advice.",
        "Without an NVIDIA GPU, CPU inference response times are substantially slower.",
      ],
      futureImprovements: [
        "Whisper audio speech-to-text integration for regional voice queries.",
        "Automated scrapers for state-specific health department gazette notifications.",
      ],
    },
  },
];
