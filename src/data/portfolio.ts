// ─── Portfolio Data ────────────────────────────────────────────────────────────
// Single source of truth for all content used across pages

export const personal = {
  name: "Bhabani Shankar Meher",
  initials: "BSM",
  title: "Senior Full-Stack Engineer",
  tagline: "Architecting Digital Scalability.",
  bio: "I am Bhabani Shankar Meher, a Senior Full-Stack Engineer dedicated to the craft of precision. I build high-performance systems where architectural integrity meets seamless user experience.",
  yearsExperience: "5+",
  github: "https://github.com/bhabani-shankar-meher",
  linkedin: "https://www.linkedin.com/in/bhabani-shankar-meher/",
  email: "bhabani.meher@outlook.com",
  location: "India (Remote-First)",
  availability: "Available for Select Opportunities",
};

export const philosophyItems = [
  {
    icon: "⬡",
    title: "Systemic Robustness",
    description:
      "Designing microservices and serverless architectures that scale horizontally without compromising latency or consistency.",
  },
  {
    icon: "◈",
    title: "Atomic Logic",
    description:
      "Writing modular, test-driven code that is easy to maintain, audit, and refactor in complex enterprise environments.",
  },
  {
    icon: "◬",
    title: "Performance Auditing",
    description:
      "Constant monitoring and optimization of the full stack—from database indexing to critical rendering paths.",
  },
  {
    icon: "⬟",
    title: "Security by Design",
    description:
      "Implementing zero-trust principles and robust encryption standards at every layer of the application.",
  },
];

export const featuredProjects = [
  {
    id: "quantum-ledger",
    title: "Quantum Ledger V2",
    category: "FINTECH · HIGH-FREQUENCY",
    description:
      "A real-time transactional engine handling 50k+ events per second with sub-millisecond latency. Built for high-frequency trading platforms requiring absolute data integrity.",
    tags: ["Go", "Kafka", "PostgreSQL", "Redis", "AWS Lambda"],
    metrics: [
      { label: "Events/sec", value: "50k+" },
      { label: "Latency", value: "<1ms" },
    ],
    color: "#89ceff",
  },
  {
    id: "neuralflow-core",
    title: "NeuralFlow Core",
    category: "AI · DISTRIBUTED SYSTEMS",
    description:
      "A distributed inference pipeline for processing large-scale computer vision datasets in the cloud. Optimized for GPU-cluster orchestration.",
    tags: ["Python", "PyTorch", "Kubernetes", "GCP", "Ray"],
    metrics: [
      { label: "Throughput", value: "10TB/day" },
      { label: "GPU Util", value: "94%" },
    ],
    color: "#3cddc7",
  },
  {
    id: "omnichannel-sync",
    title: "OmniChannel Sync",
    category: "RETAIL · ENTERPRISE",
    description:
      "Architecture for synchronizing inventory across 500+ physical stores and global digital storefronts in real-time with conflict resolution.",
    tags: ["Node.js", "React", "GraphQL", "DynamoDB", "Elasticsearch"],
    metrics: [
      { label: "Stores", value: "500+" },
      { label: "Uptime", value: "99.99%" },
    ],
    color: "#89ceff",
  },
];

export const techStackCategories = [
  {
    category: "Frontend",
    items: ["React", "Next.js", "TypeScript", "Micro-frontends", "Web Performance"],
  },
  {
    category: "Backend",
    items: ["Node.js", "Go", "Python", "REST", "GraphQL", "gRPC"],
  },
  {
    category: "Cloud & Infra",
    items: ["AWS", "GCP", "Docker", "Kubernetes", "Terraform", "CI/CD"],
  },
  {
    category: "Data",
    items: ["PostgreSQL", "Redis", "MongoDB", "Elasticsearch", "Kafka"],
  },
  {
    category: "AI / ML",
    items: ["TensorFlow", "PyTorch", "Vertex AI", "LangChain", "Vector DBs"],
  },
  {
    category: "Practices",
    items: ["TDD", "DDD", "Zero-Trust Security", "Observability", "SRE"],
  },
];

export const coreStack = [
  { name: "React / Next.js", level: 98 },
  { name: "Node.js / Go", level: 95 },
  { name: "PostgreSQL / Redis", level: 92 },
  { name: "AWS / GCP", level: 90 },
];

export const aiTools = [
  "GitHub Copilot",
  "Cursor",
  "Vertex AI",
  "LangChain",
  "OpenAI API",
  "Hugging Face",
];

export const leadershipItems = [
  "Strategic roadmap planning and execution",
  "Mentoring senior engineering talent",
  "Cross-functional stakeholder management",
  "Architecture review and technical due diligence",
];

export const deliveryMetrics = [
  { label: "Sprints Delivered", value: "200+" },
  { label: "Engineers Led", value: "25+" },
  { label: "Uptime SLA", value: "99.99%" },
  { label: "CI/CD Pipelines", value: "40+" },
];

export const engineeringImpact = [
  {
    title: "Omnicore MagicLink",
    company: "HP Inc.",
    description:
      "Redesigned authentication infrastructure for high-security enterprise environments. Reduced login friction by 40% while maintaining strict compliance standards.",
    impact: "40% reduction in login friction",
    tags: ["Next.js", "React", "TypeScript", "OAuth2", "Redis", "AWS", "GraphQL"],
  },
  {
    title: "HP Supplies",
    company: "HP Inc.",
    description:
      "End-to-end management of the ink and toner subscription ecosystem. Optimized checkout flows resulting in a 15% increase in conversion rates globally.",
    impact: "15% conversion rate lift",
    tags: ["React", "JavaScript", "TypeScript", "Node.js", "REST API"],
  },
  {
    title: "Hardware Recycling Portal",
    company: "HP Inc.",
    description:
      "Architecture of the global recycling portal. Integrated complex logistics APIs with an intuitive UX to facilitate sustainable product lifecycle management.",
    impact: "Global scale, 30+ logistics integrations",
    tags: ["React", "Node.js", "REST APIs", "GCP"],
  },
];

export const experiences = [
  {
    company: "Bounteous X Accolite",
    role: "Lead Software Engineer",
    duration: "2026 — Present",
    logo: "B",
    highlights: [
      "Architected a distributed micro-frontend ecosystem supporting 12+ enterprise brands.",
      "Led the migration of legacy monoliths to a serverless architecture on AWS Lambda.",
      "Mentored a team of 15+ engineers across three timezones, implementing CI/CD best practices.",
    ],
    metrics: [
      { label: "LCP Improvement", value: "40%" },
      { label: "API Performance", value: "38%" },
      { label: "Engineers Mentored", value: "15+" },
    ],
    tags: ["React", "Next.js", "AWS Lambda", "Micro-frontends", "CI/CD"],
  },
  {
    company: "Wipro",
    role: "Senior Software Engineer",
    duration: "2021 — 2025",
    logo: "W",
    highlights: [
      "Developed high-throughput financial trading interfaces for Fortune 500 banking clients.",
      "Optimized complex SQL queries reducing database response times by 65%.",
      "Redesigned core UI component library, improving developer productivity by 25%.",
    ],
    metrics: [
      { label: "DB Response Time", value: "-65%" },
      { label: "Dev Productivity", value: "+25%" },
      { label: "Clients Served", value: "8+" },
    ],
    tags: ["React", "Node.js", "PostgreSQL", "Java", "Microservices"],
  },
];

export const technicalMastery = [
  {
    area: "Frontend Architecture",
    description:
      "Specializing in Next.js, Micro-frontends, and Design Systems that scale across multinational organizations.",
    icon: "◫",
  },
  {
    area: "Cloud Infrastructure",
    description:
      "AWS Certified. Extensive experience with serverless, containerized, and event-driven cloud architectures.",
    icon: "☁",
  },
  {
    area: "Data Modeling",
    description:
      "Expert in SQL/NoSQL schema design, query optimization, and building resilient data pipelines.",
    icon: "⬡",
  },
  {
    area: "System Design",
    description:
      "Highly available, fault-tolerant architectures with emphasis on observability and zero-trust security.",
    icon: "◈",
  },
];

export const education = [
  {
    degree: "M.Tech in Software Systems",
    institution: "BITS Pilani",
    year: "2020 — 2024",
    description:
      "Postgraduate specialization in distributed systems, software architecture, and advanced algorithms.",
    logo: "BP",
  },
  {
    degree: "BCA (Computer Applications)",
    institution: "Sambalpur University",
    year: "2017 — 2020",
    description:
      "Foundation in computer science fundamentals, data structures, and application development.",
    logo: "SU",
  },
];

type Certification = {
  name: string;
  issuer: string;
  year: string;
  badge: string;
  verifyUrl?: string;
};

export const certifications: Certification[] = [
  {
    name: "AWS Certified Solutions Architect",
    issuer: "Amazon Web Services",
    year: "2023",
    badge: "AWS",
  },
  {
    name: "Google Cloud Professional Data Engineer",
    issuer: "Google Cloud",
    year: "2022",
    badge: "GCP",
  },
  {
    name: "Certified Kubernetes Administrator (CKA)",
    issuer: "CNCF",
    year: "2021",
    badge: "K8s",
  },
  {
    name: "Meta React Advanced",
    issuer: "Meta / Coursera",
    year: "2022",
    badge: "React",
  },
];

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Experience", href: "/experience" },
  { label: "Skills", href: "/skills" },
  { label: "Projects", href: "/skills#projects" },
  { label: "Contact", href: "/education#contact" },
];
