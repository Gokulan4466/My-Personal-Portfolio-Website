export interface ProjectTechGroups {
  frontend: string[];
  backend: string[];
  databaseInfra: string[];
}

export interface ProjectArchitectureLayer {
  layer: string;
  components: string;
  purpose: string;
}

export interface ProjectEntry {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  isFeatured: boolean;
  isPlaceholder?: boolean;
  implementationStatus: string;
  overview: string;
  problemStatement: string;
  solution: string;
  technologies: string[];
  techGroups?: ProjectTechGroups;
  completedFeatures: string[];
  plannedOrExperimentalFeatures: string[];
  myContribution: string;
  githubUrl: string;
  githubLabel: string;
  screenshot: string;
  screenshotAlt: string;
  architecture?: ProjectArchitectureLayer[];
  keyLearningOutcomes: string[];
}

/**
 * Centralized project showcase configuration.
 * Keep implementation statuses and repository links accurate and verifiable.
 */
export const projectsData: ProjectEntry[] = [
  {
    id: 'vulnshield-ai',
    title: 'VULNSHIELD AI',
    subtitle:
      'Enterprise-Grade AI-Assisted Vulnerability Prioritization and Remediation Platform',
    category: 'Vulnerability Management & Security Engineering',
    isFeatured: true,
    isPlaceholder: false,
    implementationStatus:
      'Active Development — Academic / Engineering Prototype (Not Production-Deployed)',
    overview:
      'VulnShield AI is a vulnerability management and prioritization platform designed to ingest security findings, normalize and deduplicate CVE records, compute contextual risk scores, and assist security teams with remediation guidance and false-positive triage.',
    problemStatement:
      'Vulnerability scanners often generate thousands of unprioritized findings across overlapping assets with duplicate records and limited exploitation context, making it difficult for defenders to identify which CVEs require immediate remediation.',
    solution:
      'VulnShield AI structures a multi-layer pipeline that normalizes incoming vulnerability data, enriches CVEs with severity and exploitation signals (CVSS, EPSS, and KEV intelligence concepts), surfaces searchable risk dashboards, and pairs prioritization with explainable risk scoring and AI-assisted remediation workflows.',
    technologies: [
      'React.js',
      'Vite',
      'Tailwind CSS',
      'Python',
      'FastAPI',
      'Celery',
      'Redis',
      'PostgreSQL',
      'Neo4j',
      'Elasticsearch',
    ],
    techGroups: {
      frontend: ['React.js', 'Vite', 'Tailwind CSS'],
      backend: ['Python', 'FastAPI', 'Celery', 'Redis'],
      databaseInfra: ['PostgreSQL', 'Neo4j', 'Elasticsearch'],
    },
    completedFeatures: [
      'Core vulnerability data model and CVE tracking schema',
      'Vulnerability ingestion pipeline structure with normalization and deduplication logic',
      'CVSS-based severity analysis and foundational risk scoring workflow',
      'Vulnerability dashboard UI with search and multi-criteria filtering',
      'REST API service architecture using FastAPI with asynchronous task queuing design (Celery + Redis)',
    ],
    plannedOrExperimentalFeatures: [
      'Automated EPSS (Exploit Prediction Scoring System) and CISA KEV intelligence feed synchronization (planned / experimental integration)',
      'AI-generated remediation suggestions and human-readable risk score explanations (experimental module)',
      'False-positive triage assistance workflow and graph-based asset relationship scoring in Neo4j (in progress)',
      'Automated executive and technical vulnerability reporting exports (planned)',
    ],
    myContribution:
      'Designed the end-to-end system architecture, built the React + Vite + Tailwind CSS dashboard interface, structured FastAPI backend endpoints and vulnerability normalization/deduplication workflows, and modeled multi-store persistence across PostgreSQL, Neo4j, and Elasticsearch.',
    // Add the exact public repository URL once published under github.com/Gokulan4466
    githubUrl: 'https://github.com/Gokulan4466',
    githubLabel: 'View GitHub Profile (Repo Link Editable in src/data/projects.ts)',
    screenshot: '/images/vulnshield-architecture.svg',
    screenshotAlt:
      'VulnShield AI system architecture and vulnerability dashboard concept diagram',
    architecture: [
      {
        layer: 'Presentation Layer',
        components: 'React.js · Vite · Tailwind CSS',
        purpose:
          'Interactive vulnerability dashboard, search and filtering views, risk score breakdowns, and triage workspace.',
      },
      {
        layer: 'API & Async Processing',
        components: 'Python · FastAPI · Celery · Redis',
        purpose:
          'Handles ingestion endpoints, normalization/deduplication jobs, and background scoring or enrichment tasks.',
      },
      {
        layer: 'Storage & Search Infrastructure',
        components: 'PostgreSQL · Neo4j · Elasticsearch',
        purpose:
          'Relational vulnerability/CVE records (PostgreSQL), asset/dependency relationship mapping (Neo4j), and fast log/finding indexing (Elasticsearch).',
      },
    ],
    keyLearningOutcomes: [
      'Designing practical vulnerability normalization, deduplication, and CVE lifecycle tracking pipelines',
      'Understanding how CVSS severity differs from real-world exploitability signals (EPSS and KEV)',
      'Architecting decoupled frontend, REST API, and background-worker systems for security telemetry',
      'Separating core deterministic security logic from experimental AI triage and remediation assistance',
    ],
  },
  {
    id: 'additional-security-project-slot',
    title: 'Additional Security Project Slot',
    subtitle: 'Editable Placeholder for Upcoming Lab or Tooling Repository',
    category: 'Security Labs & Tooling',
    isFeatured: false,
    isPlaceholder: true,
    implementationStatus: 'Editable Template Slot — Populate in src/data/projects.ts',
    overview:
      'Dedicated placeholder card ready for your next verified cybersecurity project—such as a network packet inspection script, OWASP Top 10 web security assessment report, or security utility published on GitHub.',
    problemStatement:
      'Document the specific security challenge or operational gap addressed by your project once completed.',
    solution:
      'Outline your technical implementation, methodology, and defensive outcome clearly without inflated claims.',
    technologies: ['Python', 'Nmap', 'Wireshark', 'Burp Suite'],
    completedFeatures: [
      'Placeholder entry structured with problem statement, solution, and learning outcomes',
      'Ready to link directly to a verified GitHub repository and project screenshot',
    ],
    plannedOrExperimentalFeatures: [
      'Replace this slot with real implemented details, repository URL, and screenshots when ready',
    ],
    myContribution:
      'Editable section — document your individual implementation, testing, and analysis work here.',
    githubUrl: 'https://github.com/Gokulan4466',
    githubLabel: 'GitHub Profile',
    screenshot: '/images/project-slot-preview.svg',
    screenshotAlt: 'Editable security project slot preview',
    keyLearningOutcomes: [
      'Keep project documentation concise, reproducible, and transparent about current implementation status',
    ],
  },
];
