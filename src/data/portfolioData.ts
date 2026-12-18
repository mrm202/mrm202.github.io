export type ProjectCategory =
  | 'Enterprise'
  | 'Agentic AI'
  | 'AI'
  | 'Personal';

export type RepoVisibility =
  | 'Enterprise Proprietary'
  | 'Personal Project'
  | 'Private Repo'
  | 'Public Repo';

export interface ExternalLinkItem {
  label: string;
  url: string;
  kind?: 'web' | 'play' | 'github';
}

export interface ArchitectureNode {
  id: string;
  label: string;
  sublabel: string;
  tier: 'client' | 'orchestration' | 'ai' | 'data' | 'security';
}

export interface FlagshipArchitecture {
  id: string;
  name: string;
  subtitle: string;
  org: string;
  visibility: RepoVisibility;
  repoSlug?: string;
  liveUrl?: string;
  links?: ExternalLinkItem[];
  headlineMetric: string;
  summary: string;
  highlights: string[];
  stack: string[];
  nodes: ArchitectureNode[];
  flows: string[];
}

export interface PortfolioProject {
  id: string;
  name: string;
  tagline: string;
  category: ProjectCategory;
  visibility: RepoVisibility;
  repoFullName?: string;
  repoUrl?: string;
  liveUrl?: string;
  links?: ExternalLinkItem[];
  year: string;
  scaleBadge: string;
  summary: string;
  highlights: string[];
  techStack: string[];
  featured?: boolean;
}

export interface ExperienceEntry {
  role: string;
  company: string;
  location: string;
  period: string;
  current?: boolean;
  summary: string;
  achievements: string[];
  stack: string[];
}

export interface CompetencyGroup {
  title: string;
  accent: 'cyan' | 'emerald' | 'amber' | 'violet' | 'rose';
  items: string[];
}

export const PROFILE = {
  name: 'Mula Ram',
  initials: 'MR',
  handle: 'mrm202',
  role: 'Tech Lead & AI/ML Engineer',
  experienceYears: '5.6 Years',
  education: 'B.Tech + M.Tech Dual Degree',
  institution: 'IIT Kharagpur',
  summary:
    'I design and ship deterministic multi-agent AI pipelines, full-SDLC enterprise platforms, and GDPR-native infrastructure. Across 5.6 years, I have owned production systems end-to-end—from multi-database schemas and FastAPI/Next.js backends to mobile apps and on-prem LLM orchestration.',
  links: {
    vercel: 'https://mularam.vercel.app',
    githubPages: 'https://mrm202.github.io',
    githubPersonal: 'https://github.com/mrm202',
    linkedin: 'https://www.linkedin.com/in/mularam/',
    tagConnectPlay:
      'https://play.google.com/store/apps/details?id=com.tagconstruction.tagconnect&hl=en_IN',
    tagRecruitWeb: 'https://tagrecruitt.tagconstructionltd.co.uk/',
  },
  telemetry: [
    {
      label: 'Core API Quality',
      value: '10,326+ tests',
      detail: '74% coverage floor enforced',
    },
    {
      label: 'Workforce Monorepo',
      value: '471 / 76',
      detail: 'FastAPI endpoints & DB tables',
    },
    {
      label: 'Enterprise AI Delivery',
      value: '20+ pilots',
      detail: 'EMEA clients via IBM watsonx CoE',
    },
  ],
};

export const FLAGSHIP_ARCHITECTURES: FlagshipArchitecture[] = [
  {
    id: 'tagos',
    name: 'tagOS — Internal Business Estate',
    subtitle: '9 unified operational apps · On-prem AI sovereignty',
    org: 'TAG Constructions Ltd (UK)',
    visibility: 'Enterprise Proprietary',
    headlineMetric: '9 Apps · 5 PostgreSQL DBs · Zero-Downtime Releases',
    summary:
      'Built as sole engineer to unify Payroll, Projects, Contracts, Workforce, Inventory, Recruitment, Audit, Admin, and CRM under a single cohesive interface with strict UK GDPR data sovereignty.',
    highlights: [
      'Federated data layer across 5 PostgreSQL databases with unified session and RBAC governance.',
      'Zero-downtime numbered release mechanism using atomic symlink cutover and instant rollback.',
      'Strict PII boundary: real worker data stays on-premises processed by local LM Studio (Qwen 35B); cloud agents operate only on synthetic/structured schemas.',
      'Immutable hash-chained document ingest ledger for tamper-evident audit verification.',
    ],
    stack: [
      'PostgreSQL (5-DB Federation)',
      'LM Studio (Qwen 35B)',
      'FastAPI',
      'React / Next.js',
      'UK GDPR',
      'Zero-Downtime Symlink',
    ],
    nodes: [
      {
        id: 'apps',
        label: '9 Business Lanes',
        sublabel: 'Payroll · CRM · Contracts · Audit · Workforce',
        tier: 'client',
      },
      {
        id: 'release',
        label: 'Release Switcher',
        sublabel: 'Atomic symlink cutover + instant rollback',
        tier: 'orchestration',
      },
      {
        id: 'sovereignty',
        label: 'Sovereignty Guard',
        sublabel: 'On-prem Qwen 35B vs Cloud Synthetic',
        tier: 'ai',
      },
      {
        id: 'db',
        label: '5-DB Federation',
        sublabel: 'PostgreSQL + Hash-Chained Ledger',
        tier: 'data',
      },
    ],
    flows: [
      'Unified gateway routes all 9 operational lanes with RBAC and JWT verification',
      'PII-bearing workloads execute strictly on-premises via LM Studio (Qwen 35B)',
      'Cloud reasoning agents receive only anonymized, schema-validated payloads',
      'Each document ingest appends a cryptographic hash to the immutable audit ledger',
    ],
  },
  {
    id: 'tag-connect',
    name: 'TAG Connect + TAG Recruit',
    subtitle: 'Workforce compliance mobile app & recruiter ATS platform',
    org: 'TAG Constructions Ltd (UK)',
    visibility: 'Enterprise Proprietary',
    links: [
      {
        label: 'TAG Connect (Google Play)',
        url: 'https://play.google.com/store/apps/details?id=com.tagconstruction.tagconnect&hl=en_IN',
        kind: 'play',
      },
      {
        label: 'TAG Recruit (Live Web)',
        url: 'https://tagrecruitt.tagconstructionltd.co.uk/',
        kind: 'web',
      },
    ],
    headlineMetric: '471 Endpoints · 76 DB Tables · 98 Document Types',
    summary:
      'Dual-facing workforce compliance platform connecting field workers (React Native Expo SDK 54, live on Google Play) and recruiters (Vite + React 19 ATS) over a shared FastAPI core.',
    highlights: [
      'Shared FastAPI backend serving 471 endpoints across 76 relational PostgreSQL tables.',
      'Multimodal vision pipeline built on Gemini 2.5 Pro (Vertex AI) with automatic Claude Haiku fallback.',
      'Processes 70+ trade card types and 28 government ID types via confidence-threshold routing.',
      'Pairs AWS Transcribe for field audio diary speech-to-text with DeepSeek R1 for structured timesheet parsing.',
    ],
    stack: [
      'FastAPI',
      'Expo SDK 54',
      'React 19',
      'Gemini 2.5 Pro',
      'Claude Haiku',
      'DeepSeek R1',
      'AWS Transcribe',
      'PostgreSQL',
    ],
    nodes: [
      {
        id: 'clients',
        label: 'Mobile + ATS Web',
        sublabel: 'Google Play App & Live Web Portal',
        tier: 'client',
      },
      {
        id: 'api',
        label: 'FastAPI Core',
        sublabel: '471 endpoints · Confidence Router',
        tier: 'orchestration',
      },
      {
        id: 'vision',
        label: 'Vision & STT',
        sublabel: 'Gemini 2.5 Pro → Haiku + DeepSeek R1',
        tier: 'ai',
      },
      {
        id: 'storage',
        label: '76-Table Schema',
        sublabel: 'HMAC Blind Indexes + AES-128',
        tier: 'data',
      },
    ],
    flows: [
      'Workers capture trade cards, IDs, or audio diaries inside the TAG Connect mobile app',
      'Gemini 2.5 Pro (Vertex AI) extracts fields; low-confidence results fail over to Claude Haiku',
      'AWS Transcribe and DeepSeek R1 convert site voice notes into structured timesheets',
      'TAG Recruit ATS updates compliance verification and onboarding status in real time',
    ],
  },
  {
    id: 'buildin',
    name: 'BuildIn — Real Estate Lifecycle AI',
    subtitle: '14 autonomous agents · 18+ stakeholder RBAC platform',
    org: 'mrm202/buildin',
    visibility: 'Private Repo',
    repoSlug: 'mrm202/buildin',
    liveUrl: 'https://buildin-eight.vercel.app',
    links: [
      {
        label: 'Live App',
        url: 'https://buildin-eight.vercel.app',
        kind: 'web',
      },
    ],
    headlineMetric: '14 AI Agents · 40+ GenAI Apps · 18+ RBAC Roles',
    summary:
      'Modular Next.js 15 platform covering the end-to-end real estate project lifecycle—from land acquisition and collaborative BIM design to construction execution, finance, interiors, and handover.',
    highlights: [
      '14 autonomous LangGraph & Claude agents (Project Coordinator, Procurement, Financial Controller, Safety Sentinel, Quality Inspector, and more).',
      'Secured with Prisma + PostgreSQL Row-Level Security (RLS), NextAuth v5, and OPA policy checks.',
      'Real-time collaboration and agent participation streamed via Socket.io, GraphQL Yoga, Redis, and KafkaJS.',
      'Every autonomous agent action is logged to an immutable AgentDecisionLog.',
    ],
    stack: [
      'Next.js 15',
      'React 19',
      'LangGraph',
      'Claude SDK',
      'Prisma + RLS',
      'OPA RBAC',
      'Socket.io',
      'KafkaJS',
      'Vitest',
    ],
    nodes: [
      {
        id: 'ui',
        label: '24 Lifecycle Views',
        sublabel: 'PM Hub · BIM Studio · Finance · Chat',
        tier: 'client',
      },
      {
        id: 'rbac',
        label: 'Auth + OPA Guard',
        sublabel: 'NextAuth v5 · 18+ Stakeholder Roles',
        tier: 'security',
      },
      {
        id: 'agents',
        label: '14 LangGraph Agents',
        sublabel: 'Coordinator · Safety · Procurement',
        tier: 'ai',
      },
      {
        id: 'bus',
        label: 'Event & Data Layer',
        sublabel: 'Prisma RLS · KafkaJS · Redis · Socket.io',
        tier: 'data',
      },
    ],
    flows: [
      'Stakeholder updates and field telemetry stream across Socket.io and KafkaJS',
      'OPA policy guard enforces 18-role authorization down to PostgreSQL RLS',
      '14 LangGraph agents proactively detect schedule blockers, PPE snags, and procurement gaps',
      'Every autonomous decision is persisted to an immutable AgentDecisionLog',
    ],
  },
  {
    id: 'insightpilot',
    name: 'InsightPilot (NeuralLedger)',
    subtitle: 'Conversational financial intelligence · NL-to-SQL & SHAP',
    org: 'mrm202/insightpilot',
    visibility: 'Private Repo',
    repoSlug: 'mrm202/insightpilot_backend',
    headlineMetric: 'SSE Streaming · LangGraph SQL · SHAP Explainability',
    summary:
      'Financial intelligence platform allowing users to query ledgers in plain English, generating validated PostgreSQL queries, streaming Plotly/Recharts dashboards, and enforcing PDPL governance.',
    highlights: [
      'LangGraph multi-agent router translates natural-language questions into parameterized SQL.',
      'Server-Sent Events (SSE) stream live query execution and auto-rendered Plotly.js & Recharts visualizations.',
      'Includes dedicated Credit Control Agent, PDPL compliance, Security Audit, and Ethical AI modules.',
      'Predictive analytics pipeline powered by scikit-learn and SHAP on Celery + Redis workers.',
    ],
    stack: [
      'FastAPI',
      'LangGraph',
      'Celery + Redis',
      'Next.js 14',
      'PostgreSQL',
      'Plotly.js',
      'Recharts',
      'scikit-learn',
      'SHAP',
    ],
    nodes: [
      {
        id: 'nlq',
        label: 'NL Query & Canvas UI',
        sublabel: 'Next.js 14 · TanStack Query · Plotly',
        tier: 'client',
      },
      {
        id: 'graph',
        label: 'LangGraph SQL Router',
        sublabel: 'NLP Interface + Credit Control Agent',
        tier: 'ai',
      },
      {
        id: 'gov',
        label: 'Governance & ML',
        sublabel: 'PDPL Compliance · SHAP · Ethical AI',
        tier: 'security',
      },
      {
        id: 'async',
        label: 'Async Workers & DB',
        sublabel: 'Celery + Redis + PostgreSQL',
        tier: 'data',
      },
    ],
    flows: [
      'Users enter plain-English financial queries in the Next.js 14 workspace',
      'LangGraph agents synthesize safe SQL and enforce PDPL compliance constraints',
      'Celery workers execute forecasting models with scikit-learn and SHAP attribution',
      'SSE streams interactive Plotly and Recharts cards onto drag-and-drop dashboards',
    ],
  },
  {
    id: 'tag-pay',
    name: 'TAG Pay — Construction Payroll Engine',
    subtitle: 'Exact-precision financial math · Multi-project apportionment',
    org: 'TAG Constructions Ltd (UK)',
    visibility: 'Enterprise Proprietary',
    headlineMetric: 'Decimal.js Math · 5-Role RBAC · Sage CSV Export',
    summary:
      'Full-lifecycle construction payroll platform engineered to eliminate floating-point arithmetic drift across complex shift-based models and multi-project cost allocations.',
    highlights: [
      'Deterministic financial math via Decimal.js across every rate, tax band, and deduction.',
      'Multi-project weighted cost apportionment engine backed by queue-managed batch processing.',
      '5-role RBAC enforcement paired with immutable audit trails for UK compliance.',
      'Automated Sage CSV export pipelines for downstream accounting reconciliation.',
    ],
    stack: ['Next.js 14', 'TypeScript', 'Prisma', 'PostgreSQL', 'Decimal.js', '5-Role RBAC', 'Sage Export'],
    nodes: [
      {
        id: 'portal',
        label: 'Payroll Console',
        sublabel: '5-Role RBAC · Shift & Cost Views',
        tier: 'client',
      },
      {
        id: 'math',
        label: 'Decimal.js Core',
        sublabel: 'Exact-Precision Financial Math',
        tier: 'orchestration',
      },
      {
        id: 'apportion',
        label: 'Cost Apportionment',
        sublabel: 'Multi-Project Weighted Split + Queue',
        tier: 'security',
      },
      {
        id: 'export',
        label: 'Ledger & Sage Export',
        sublabel: 'Immutable Audit Trail + CSV',
        tier: 'data',
      },
    ],
    flows: [
      'Approved shift records enter queue-managed payroll computation',
      'Decimal.js core calculates gross pay, deductions, and weighted multi-project splits',
      'Every calculation and approval step is sealed in an immutable audit log',
      'Reconciled pay runs export cleanly to Sage-compatible CSV ledgers',
    ],
  },
  {
    id: 'finance-skills-agent',
    name: 'Boundary-Enforced Finance AI',
    subtitle: 'Deterministic SaaS/GAAP analytics · AST SQL guard · WORM audit',
    org: 'mrm202/finance-skills-agent',
    visibility: 'Public Repo',
    repoSlug: 'mrm202/finance-skills-agent',
    links: [
      {
        label: 'GitHub Repo',
        url: 'https://github.com/mrm202/finance-skills-agent',
        kind: 'github',
      },
    ],
    headlineMetric: 'LangGraph Send() · sqlglot AST Guard · SHA-256 Skills',
    summary:
      'Boundary-enforced financial AI orchestrator separating probabilistic Agent Skills from AST-guarded SQL, deterministic GAAP/SaaS math, SSRF-safe asset delivery, and durable HITL approval gates.',
    highlights: [
      '4 SHA-256-pinned local Agent Skills (skills.lock.json) failing closed on 1-byte tampers with host RBAC intersection.',
      'Recursive sqlglot AST read-only SQL guard blocking writable CTEs, stacked statements, and DDL/DML while clamping LIMIT <= 500.',
      'Deterministic Python SaaS/GAAP formulas (ARR vs ASC 606 revenue, GRR/NRR base-erosion flags) & declarative Pydantic v2 Plotly specs.',
      'SSRF-safe HTTPS:443 image proxy with IPv6 transition unwrapping, plus LangGraph interrupt() HITL gates & SQLite WORM audit ledger.',
    ],
    stack: [
      'FastAPI',
      'LangGraph',
      'Next.js',
      'sqlglot',
      'Pydantic v2',
      'Plotly.js',
      'Streamable HTTP MCP',
      'SQLite WORM',
    ],
    nodes: [
      {
        id: 'ingress',
        label: 'Ingress & Semantic Router',
        sublabel: 'NFKC Normalizer (<80ms) · Scoped Plan',
        tier: 'client',
      },
      {
        id: 'branches',
        label: 'LangGraph Send() Branches',
        sublabel: 'Text2SQL · SEC/Web · Host Math Isolation',
        tier: 'orchestration',
      },
      {
        id: 'guards',
        label: 'Security & Skill Boundaries',
        sublabel: 'sqlglot AST · SHA-256 Skills · SSRF Proxy',
        tier: 'security',
      },
      {
        id: 'ledger',
        label: 'HITL Gate & WORM Ledger',
        sublabel: 'AsyncSqliteSaver · Append-Only Audit',
        tier: 'data',
      },
    ],
    flows: [
      'Ingress normalizer strips homoglyphs and routes scoped inputs via LangGraph Send() into isolated branches',
      'sqlglot AST guard and SHA-256 skill manifests enforce read-only SQL and RBAC boundaries outside the LLM',
      'Deterministic Python tools compute audited SaaS/GAAP KPIs and hydrate declarative Plotly waterfall specs',
      'Synthesized output pauses at a durable HITL interrupt() gate before sealing into the WORM audit ledger',
    ],
  },
];

export const ALL_PROJECTS: PortfolioProject[] = [
  {
    id: 'proj-tagos',
    name: 'tagOS — Internal Business Estate',
    tagline: '9 enterprise apps unified across 5 PostgreSQL DBs with on-prem Qwen 35B sovereignty',
    category: 'Enterprise',
    visibility: 'Enterprise Proprietary',
    year: '2026',
    scaleBadge: '9 Apps · 5 DBs',
    featured: true,
    summary:
      'Internal business operating system for TAG Constructions Ltd unifying Payroll, Projects, Contracts, Workforce, Inventory, Recruitment, Audit, Admin, and CRM with zero-downtime symlink cutovers.',
    highlights: [
      'Federated data architecture spanning 5 PostgreSQL databases.',
      'On-prem LM Studio (Qwen 35B) processes real worker PII while cloud agents handle synthetic schemas only.',
      'Immutable hash-chained document ingest ledger and instant symlink rollback.',
    ],
    techStack: ['PostgreSQL', 'LM Studio (Qwen 35B)', 'FastAPI', 'React', 'UK GDPR', 'AES-128', 'HMAC'],
  },
  {
    id: 'proj-tag-connect',
    name: 'TAG Connect + TAG Recruit',
    tagline: '471-endpoint workforce compliance & ATS ecosystem live on Google Play & Web',
    category: 'Enterprise',
    visibility: 'Enterprise Proprietary',
    liveUrl: 'https://tagrecruitt.tagconstructionltd.co.uk/',
    links: [
      {
        label: 'TAG Connect (Google Play)',
        url: 'https://play.google.com/store/apps/details?id=com.tagconstruction.tagconnect&hl=en_IN',
        kind: 'play',
      },
      {
        label: 'TAG Recruit (Web)',
        url: 'https://tagrecruitt.tagconstructionltd.co.uk/',
        kind: 'web',
      },
    ],
    year: '2026',
    scaleBadge: '471 Endpoints · 76 Tables',
    featured: true,
    summary:
      'Dual-facing worker mobile app (published on Google Play) and recruiter ATS web portal (Vite + React 19) backed by a shared FastAPI core and multimodal AI extraction.',
    highlights: [
      'Extracts 70+ trade card types and 28 ID types via Gemini 2.5 Pro (Vertex AI) with automatic Claude Haiku fallback.',
      'Confidence-threshold routing paired with AWS Transcribe audio diary STT and DeepSeek R1 timesheet parsing.',
      'Protected by 10,326+ automated tests enforcing a 74% coverage floor.',
    ],
    techStack: ['FastAPI', 'Expo SDK 54', 'React 19', 'Gemini 2.5 Pro', 'Claude Haiku', 'DeepSeek R1', 'AWS Transcribe'],
  },
  {
    id: 'proj-tag-pay',
    name: 'TAG Pay — Construction Payroll Engine',
    tagline: 'Exact-precision Decimal.js payroll core with multi-project apportionment & Sage export',
    category: 'Enterprise',
    visibility: 'Enterprise Proprietary',
    year: '2026',
    scaleBadge: '5-Role RBAC · Decimal.js',
    featured: true,
    summary:
      'Full-lifecycle payroll engine designed to eliminate floating-point rounding drift across complex shift-based construction pay models.',
    highlights: [
      'Multi-project weighted cost apportionment and queue-managed payroll batches.',
      '5-role RBAC, immutable audit trails, and Sage CSV export integrations.',
    ],
    techStack: ['Next.js 14', 'TypeScript', 'Prisma', 'PostgreSQL', 'Decimal.js'],
  },
  {
    id: 'proj-buildin',
    name: 'BuildIn',
    tagline: 'Unified Real Estate Lifecycle Platform with 14 autonomous AI agents & 18+ RBAC roles',
    category: 'Enterprise',
    visibility: 'Private Repo',
    repoFullName: 'mrm202/buildin',
    liveUrl: 'https://buildin-eight.vercel.app',
    year: '2026',
    scaleBadge: '14 AI Agents · 24 Views',
    featured: true,
    summary:
      'AI-native Next.js 15 monorepo replacing 12+ fragmented construction and real estate tools across 7 lifecycle phases and 6 cross-cutting modules.',
    highlights: [
      '14 autonomous LangGraph & Claude agents with mandatory AgentDecisionLog auditing.',
      'PostgreSQL Row-Level Security via Prisma, OPA policy RBAC, Socket.io, KafkaJS, and GraphQL Yoga.',
      'Includes collaborative BIM Design Studio, Financial Control, Team Chat, and a 57-page technical proposal.',
    ],
    techStack: ['Next.js 15', 'React 19', 'LangGraph', 'Anthropic SDK', 'Prisma', 'PostgreSQL', 'Socket.io', 'KafkaJS', 'Vitest'],
  },
  {
    id: 'proj-finance-skills-agent',
    name: 'Boundary-Enforced Finance AI',
    tagline: 'Deterministic financial AI with AST-guarded SQL, SHA-256 skills & WORM audit ledger',
    category: 'Agentic AI',
    visibility: 'Public Repo',
    repoFullName: 'mrm202/finance-skills-agent',
    repoUrl: 'https://github.com/mrm202/finance-skills-agent',
    links: [
      {
        label: 'GitHub Repo',
        url: 'https://github.com/mrm202/finance-skills-agent',
        kind: 'github',
      },
    ],
    year: '2026',
    scaleBadge: 'LangGraph · AST SQL · WORM',
    featured: true,
    summary:
      'Full-stack FastAPI + Next.js financial AI orchestrator enforcing architectural security and math boundaries outside the LLM—separating SHA-256-pinned skills from AST-validated SQL, deterministic GAAP/SaaS formulas, and SSRF-safe asset proxying.',
    highlights: [
      'LangGraph Send() branch isolation across Text2SQL, SEC EDGAR/Web MCP, and Host Math with SSE v2 subgraph streaming.',
      'Recursive sqlglot AST guard blocking writable CTEs and DDL/DML, plus SSRF-safe HTTPS:443 image proxy and SHA-256 skill lockfile.',
      'Declarative Pydantic v2 Plotly waterfall specs, durable HITL interrupt() gates, and trigger-enforced SQLite WORM audit ledger.',
    ],
    techStack: ['FastAPI', 'LangGraph', 'Next.js', 'sqlglot', 'Pydantic v2', 'Plotly.js', 'MCP', 'SQLite'],
  },
  {
    id: 'proj-insightpilot',
    name: 'InsightPilot (NeuralLedger)',
    tagline: 'AI Financial Intelligence with LangGraph NL-to-SQL, SSE Plotly charts & SHAP analytics',
    category: 'Agentic AI',
    visibility: 'Private Repo',
    repoFullName: 'mrm202/insightpilot_backend',
    year: '2026',
    scaleBadge: 'LangGraph · SSE · SHAP',
    featured: true,
    summary:
      'Full-stack financial intelligence platform translating plain-English prompts into validated SQL, streaming dynamic charts, and enforcing PDPL & ethical AI governance.',
    highlights: [
      'FastAPI + Celery/Redis backend with dedicated modules for Credit Control Agent, PDPL Compliance, and Ethical AI.',
      'Next.js 14 + TanStack Query/Table frontend rendering auto-generated Plotly.js and Recharts drag-and-drop dashboards.',
      'Predictive analytics pipeline powered by scikit-learn and SHAP.',
    ],
    techStack: ['FastAPI', 'LangGraph', 'Celery', 'Redis', 'PostgreSQL', 'Next.js 14', 'Plotly.js', 'Recharts', 'scikit-learn', 'SHAP'],
  },
  {
    id: 'proj-mynaksh',
    name: 'MyNaksh Personalized AI Chat',
    tagline: 'FastAPI + Claude/OpenAI conversational engine with structured long-term memory',
    category: 'Agentic AI',
    visibility: 'Public Repo',
    repoFullName: 'mrm202/mynaksh-chatbot',
    repoUrl: 'https://github.com/mrm202/mynaksh-chatbot',
    year: '2026',
    scaleBadge: 'Long-Term Memory',
    summary:
      'Conversational AI service extracting typed long-term memories (category, key, value, confidence, expiry) in SQLite and scoring relevant memories per turn.',
    highlights: [
      'Swappable LLM provider interface (Anthropic Claude, OpenAI, Mock) with unit and E2E pytest suites.',
    ],
    techStack: ['FastAPI', 'Anthropic Claude', 'OpenAI', 'SQLite', 'Pydantic', 'pytest'],
  },
  {
    id: 'proj-hcl-travel',
    name: 'Travel Reimbursement Approval Agent',
    tagline: 'Multi-provider GenAI agentic workflow for automated expense policy auditing',
    category: 'Agentic AI',
    visibility: 'Personal Project',
    repoFullName: 'mrm202/hcltech-travel-reimbursement-agent',
    repoUrl: 'https://github.com/mrm202/hcltech-travel-reimbursement-agent',
    year: '2026',
    scaleBadge: 'Agentic Workflow',
    summary:
      'Agentic policy verification and approval system auditing travel expense claims and receipts across Anthropic and OpenAI model backends.',
    highlights: [
      'Executed across multi-provider agent notebooks with interactive UI verification.',
    ],
    techStack: ['Python', 'Anthropic Claude', 'GenAI Agents', 'Jupyter'],
  },
  {
    id: 'proj-face-retouch',
    name: 'Face Retouch GAN',
    tagline: 'Deep learning facial retouching pipeline trained on FFHQ → FFHQR',
    category: 'AI',
    visibility: 'Public Repo',
    repoFullName: 'mrm202/face-retouch-gan',
    repoUrl: 'https://github.com/mrm202/face-retouch-gan',
    year: '2025',
    scaleBadge: 'GAN · FFHQ/FFHQR',
    summary:
      'Generative image-to-image translation model trained on Flickr-Faces-HQ (FFHQ) to FFHQR to eliminate acne and pigmentation while preserving identity.',
    highlights: [
      'End-to-end PyTorch/Jupyter training and qualitative evaluation pipeline.',
    ],
    techStack: ['PyTorch', 'GANs', 'Computer Vision', 'FFHQ'],
  },
  {
    id: 'proj-facematch',
    name: 'FaceMatch & Cattle Face Match',
    tagline: 'Siamese CNN verification (~90–91% LFWcrop accuracy) & livestock biometric matching',
    category: 'AI',
    visibility: 'Public Repo',
    repoFullName: 'mrm202/facematch',
    repoUrl: 'https://github.com/mrm202/facematch',
    year: '2021',
    scaleBadge: '90–91% LFWcrop',
    summary:
      'Two-branch Siamese convolutional neural network with Leaky ReLU activations and geometric augmentation for human and bovine biometric verification.',
    highlights: [
      'Achieved 90–91% verification accuracy on LFWcrop_grey with false-positive and false-negative diagnostics.',
    ],
    techStack: ['Python', 'Keras', 'Siamese CNN', 'scikit-image', 'Computer Vision'],
  },
  {
    id: 'proj-airboard',
    name: 'AirBoard — Paint & Write on Air',
    tagline: 'Real-time hand-tracking air-drawing canvas built with computer vision',
    category: 'AI',
    visibility: 'Public Repo',
    repoFullName: 'mrm202/AirBoard--Paint-and-Write-on-Air',
    repoUrl: 'https://github.com/mrm202/AirBoard--Paint-and-Write-on-Air',
    year: '2021',
    scaleBadge: 'Real-Time CV',
    summary:
      'Touchless air-drawing and writing application driven by real-time hand landmark tracking.',
    highlights: [
      'Companion to production mediapipe.js + React air-drawing and PyOpenGL/PyTorch3D CAD tools built at CODIIS.',
    ],
    techStack: ['Python', 'OpenCV', 'MediaPipe', 'Computer Vision'],
  },
  {
    id: 'proj-doc-ai',
    name: 'Document AI, InvoiceNet & ID OCR Suite',
    tagline: 'Structured extraction pipelines for invoices, resumes (70+ fields) & identity cards',
    category: 'AI',
    visibility: 'Personal Project',
    repoFullName: 'mrm202/InvoiceNet',
    year: '2023',
    scaleBadge: 'IDs · Invoices · Resumes',
    summary:
      'Intelligent document processing suite spanning InvoiceNet, SROIE2019, PAN/Aadhaar/Passport/DL OCR, and RecruitAI resume parsing.',
    highlights: [
      'Combines morphological cropping, Tesseract/Cloud Vision OCR, and LongFormer/BERT span extraction.',
    ],
    techStack: ['PyTorch', 'LongFormer', 'BERT', 'OpenCV', 'Tesseract', 'Python'],
  },
  {
    id: 'proj-successbook',
    name: 'SuccessBook',
    tagline: '100% free, bilingual Indian competitive exam prep platform with 67,000+ questions',
    category: 'Personal',
    visibility: 'Personal Project',
    year: '2026',
    scaleBadge: '67,000+ Questions',
    featured: true,
    summary:
      'Ad-free mobile and web exam preparation platform covering SSC, Banking, Railways, UPSC, State PSC, Defence, and Teaching with offline caching and Gemini AI study support.',
    highlights: [
      'Expo SDK 58 (React Native 0.88 / React 19.3) with Firebase Firestore, Phone Auth, and Web Hosting.',
      'SM-2 spaced repetition revision queue, Hindi & English bilingual explanations, and timed mock tests.',
      'Automated E2E screen verification and GitHub Actions APK/AAB CI builds.',
    ],
    techStack: ['React Native', 'Expo SDK 58', 'TypeScript', 'Firebase Firestore', 'Gemini API', 'Reanimated 4'],
  },
  {
    id: 'proj-brainspark',
    name: 'BrainSpark Kids',
    tagline: 'COPPA-compliant kids cognitive training app: 10 mini-games across 180 adaptive levels',
    category: 'Personal',
    visibility: 'Personal Project',
    year: '2026',
    scaleBadge: '10 Games · 180 Levels',
    summary:
      'Offline-first brain training app for ages 5–12 built in Expo SDK 58 with an adaptive difficulty engine (1–10 scale), Lottie animations, trump-card power-ups, and zero PII logging.',
    highlights: [
      '10 cognitive mini-games spanning 6 worlds × 30 levels (180 total levels).',
      'Verified end-to-end with Jest, React Native Testing Library, Detox, and Playwright.',
    ],
    techStack: ['React Native', 'Expo SDK 58', 'TypeScript', 'Reanimated 4', 'Lottie', 'Detox', 'Playwright'],
  },
  {
    id: 'proj-logic-empire',
    name: 'Logic Empire',
    tagline: 'Strategy puzzle & turn-based combat mobile game backed by 739+ automated tests',
    category: 'Personal',
    visibility: 'Personal Project',
    year: '2026',
    scaleBadge: '12 Puzzle Types · 739+ Tests',
    summary:
      'Android Play Store strategy puzzle game combining 12 puzzle categories with turn-based army combat, dual-currency progression, and idle territory income.',
    highlights: [
      'GitHub Actions CI enforces TypeScript checks and 739+ Jest tests on every PR alongside nightly runs.',
      'Includes Puppeteer visual verification and Detox E2E suites.',
    ],
    techStack: ['React Native', 'Expo SDK 58', 'TypeScript', 'Jest', 'Detox', 'GitHub Actions'],
  },
];

export const EXPERIENCE: ExperienceEntry[] = [
  {
    role: 'Tech Lead',
    company: 'TAG Constructions Ltd',
    location: 'United Kingdom',
    period: 'Feb 2026 – Present',
    current: true,
    summary:
      'Sole engineer owning the end-to-end SDLC across mobile, web frontend, backend APIs, multimodal AI pipelines, and cloud/on-prem infrastructure.',
    achievements: [
      'Architected tagOS unifying 9 business applications over a 5-PostgreSQL database federation with zero-downtime symlink releases and instant rollback.',
      'Enforced strict UK GDPR data sovereignty: worker PII stays on-premises processed by LM Studio (Qwen 35B) while cloud agents handle synthetic schemas.',
      'Built and shipped TAG Connect (Google Play) + TAG Recruit (471 FastAPI endpoints, 76 DB tables) with Gemini 2.5 Pro + Claude Haiku vision fallback across 70+ trade cards & 28 ID types.',
      'Engineered TAG Pay using Decimal.js precision financial math, multi-project cost apportionment, 5-role RBAC, and immutable audit trails.',
      'Sustained extreme engineering rigor with 10,326+ automated tests and a 74% coverage floor on the core API.',
    ],
    stack: ['FastAPI', 'Next.js 14', 'Expo SDK 54', 'React 19', 'PostgreSQL', 'Gemini 2.5 Pro', 'Claude Haiku', 'Qwen 35B', 'DeepSeek R1'],
  },
  {
    role: 'AI Engineer',
    company: 'IBM India Pvt Ltd (watsonx Centre of Excellence)',
    location: 'Bengaluru',
    period: 'Oct 2023 – Jan 2026',
    summary:
      'Delivered 20+ production-targeted Generative AI pilots for EMEA enterprise clients through the watsonx Centre of Excellence.',
    achievements: [
      'Built an Autonomous Coding Agent using LangGraph to automate requirement analysis, code generation, testing, and version control.',
      'Developed a Car Buying Assistant powered by multi-agent LangGraph orchestration for Text-to-SQL, web search, RAG, and financial estimation.',
      'Engineered a Multimodal RAG Bot for market report analysis leveraging Llama-Vision models for chart and table extraction.',
    ],
    stack: ['LangGraph', 'watsonx', 'Llama-Vision', 'Text-to-SQL', 'Multimodal RAG', 'Python', 'AWS'],
  },
  {
    role: 'Software Engineer (AI/ML)',
    company: 'TalentRecruit Software',
    location: 'Bengaluru',
    period: 'Jan 2022 – Sept 2023',
    summary:
      'Designed and trained production NLP and transformer architectures for document understanding and semantic candidate matching.',
    achievements: [
      'Trained LongFormer Transformer networks in PyTorch for a high-accuracy Resume Parser extracting 70+ distinct fields.',
      'Built ML-based candidate shortlisting models using transformer-based Siamese networks for semantic text similarity.',
    ],
    stack: ['PyTorch', 'LongFormer', 'Siamese Transformers', 'NLP', 'Python'],
  },
  {
    role: 'Software Engineer',
    company: 'CODIIS, IIT Madras Research Park',
    location: 'Chennai',
    period: 'Jun 2021 – Dec 2021',
    summary:
      'Built real-time computer vision experiences and interactive 3D CAD geometry manipulation tools.',
    achievements: [
      'Created interactive computer vision applications including an air-drawing canvas using mediapipe.js and React.',
      'Developed 3D CAD model interaction tools (rendering, rotating, and splitting meshes) using PyOpenGL and PyTorch3D.',
    ],
    stack: ['MediaPipe.js', 'React', 'PyOpenGL', 'PyTorch3D', 'Computer Vision'],
  },
];

export const COMPETENCY_GROUPS: CompetencyGroup[] = [
  {
    title: 'AI/ML & Agentic Architecture',
    accent: 'cyan',
    items: ['Agentic AI (LangGraph, CrewAI)', 'Retrieval-Augmented Generation (RAG)', 'Intelligent Document Processing', 'LoRA & PEFT', 'Multimodal AI', 'Text-to-SQL & SHAP'],
  },
  {
    title: 'Foundation & Vision Models',
    accent: 'violet',
    items: ['Gemini 2.5 Pro (Vertex AI)', 'Claude (Haiku / Sonnet)', 'DeepSeek R1', 'Qwen 35B (LM Studio)', 'Llama Series & Llama-Vision', 'LongFormer & Siamese Nets'],
  },
  {
    title: 'Backend, Data & Cloud',
    accent: 'emerald',
    items: ['Python & FastAPI', 'Next.js 14 / 15', 'Celery & Redis', 'PostgreSQL (5-DB Federation & pgvector)', 'Neo4j (HNSW) & ChromaDB', 'AWS (Bedrock, SageMaker, RDS, EC2, Transcribe)', 'Docker & CI/CD'],
  },
  {
    title: 'Frontend & Mobile Ecosystem',
    accent: 'amber',
    items: ['React 19 & TypeScript', 'React Native (Expo SDK 54–58)', 'Zustand & TanStack Query', 'Tailwind CSS & Radix UI', 'Plotly.js & Recharts', 'Socket.io & SSE Streaming'],
  },
  {
    title: 'Security, Compliance & Quality',
    accent: 'rose',
    items: ['UK GDPR-Native Sovereignty', 'AES-128 & HMAC Blind Indexes', 'RBAC / OPA & JWT', 'Immutable Hash-Chained Ledgers', 'PDPL & COPPA Compliance', '10,326+ Automated Tests (74% Floor)'],
  },
];
