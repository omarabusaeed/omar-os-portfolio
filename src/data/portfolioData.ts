export interface ProfileMetric {
  id: string;
  value: number;
  suffix: string;
  label: string;
  sublabel: string;
}

export interface ExperienceItem {
  id: string;
  logCode: string;
  organization: string;
  role: string;
  duration: string;
  mode: string;
  status: 'Completed';
  domainTag: 'Cybersecurity' | 'Artificial Intelligence';
  summary: string;
  highlights: string[];
  tools: string[];
  verificationNote?: string;
}

export interface CapabilityGroup {
  domain: string;
  tagline: string;
  accent: 'emerald' | 'cyan' | 'violet';
  coreProficiencies: string[];
  appliedProjectStack: string[];
}

export interface ResearchInitiative {
  id: string;
  name: string;
  subtitle: string;
  status: 'Research and Development';
  domain: string;
  overview: string;
  plannedArchitecture: string[];
  proposedStack: string[];
  distinctionNote: string;
}

export interface CertificationItem {
  id: string;
  issuer: string;
  title: string;
  domain: string;
  verifiedSource: string;
}

export const OWNER_PROFILE = {
  osName: 'OMAR_OS',
  version: 'v2.4.0-SEC',
  name: 'Omar Abu Saeed P M',
  shortName: 'Omar Abu Saeed',
  identity: 'Cybersecurity | Software Development | Artificial Intelligence',
  slogan: 'BUILD. ANALYZE. SECURE.',
  location: 'Chennai, Tamil Nadu, India',
  email: 'abusaeedpm@gmail.com',
  phone: '+91 9025206916',
  githubUrl: 'https://github.com/omarabusaeed',
  githubHandle: 'omarabusaeed',
  linkedinUrl: 'https://linkedin.com/in/abu77',
  linkedinHandle: 'linkedin.com/in/abu77',
  resumePdfUrl: '/Omar_Abu_Saeed_Resume.pdf',
  resumeFileName: 'Omar_Abu_Saeed_Resume.pdf',
  heroDescription:
    'I build security-focused systems, intelligent applications and digital experiences that solve real-world challenges. My work spans cybersecurity, system intelligence, artificial intelligence, accessibility solutions and client-focused web development.',
  aboutParagraphs: [
    'I am Omar Abu Saeed, a cybersecurity-focused developer with a strong interest in secure software engineering, artificial intelligence and intelligent automation.',
    'My experience includes three completed internships across cybersecurity and artificial intelligence, hands-on security assessments, competitive cybersecurity challenges and the development of multidisciplinary technical projects.',
    'Beyond personal engineering projects, I have also developed websites for real-world clients, combining technical implementation with business requirements, user experience and professional digital presentation.',
    'I approach every project with an analytical and security-first mindset, focusing on practical innovation, reliability and meaningful real-world impact.',
  ],
  education: {
    degree: 'B.E., Computer Science and Engineering (Cybersecurity)',
    institution: 'Velammal Engineering College, Chennai (Anna University)',
    period: '2023 – 2027',
    cgpa: '8.2 CGPA',
    coursework: [
      'Network Security',
      'Cryptography',
      'Ethical Hacking',
      'Digital Forensics',
      'Cloud Security',
      'SOC Operations',
      'DBMS',
    ],
    secondary: 'Higher Secondary (Science & Mathematics) — MEASI Matriculation HSS, Chennai (2023 · 89%)',
  },
} as const;

/**
 * Single source of truth for the animated statistics section.
 * Strictly avoids inflating numbers or counting R&D initiatives as completed projects.
 */
export const PROFESSIONAL_METRICS: ProfileMetric[] = [
  {
    id: 'completed-projects',
    value: 7,
    suffix: '+',
    label: 'Completed Projects',
    sublabel: '6 technical + 2 client builds in archive',
  },
  {
    id: 'client-projects',
    value: 2,
    suffix: '+',
    label: 'Client Projects',
    sublabel: 'CareDent & Chennai Mehendi Art live',
  },
  {
    id: 'internships',
    value: 3,
    suffix: '',
    label: 'Completed Internships',
    sublabel: 'Across 2 organizations (Cybersecurity & AI)',
  },
  {
    id: 'certifications',
    value: 5,
    suffix: '+',
    label: 'Certifications',
    sublabel: 'Cisco, MongoDB & NPTEL verified',
  },
  {
    id: 'ctf-competitions',
    value: 8,
    suffix: '+',
    label: 'CTF Competitions',
    sublabel: 'Offensive & defensive security challenges',
  },
  {
    id: 'core-domains',
    value: 3,
    suffix: '',
    label: 'Core Technical Domains',
    sublabel: 'Cybersecurity · Software Dev · AI',
  },
  {
    id: 'tryhackme-rooms',
    value: 30,
    suffix: '+',
    label: 'TryHackMe Rooms Completed',
    sublabel: 'Recon, exploitation, KOTH & privesc labs',
  },
];

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    id: 'shadowfox-cyber',
    logCode: 'EVT-2026-06 // SEC-INTERN',
    organization: 'ShadowFox',
    role: 'Cybersecurity Intern',
    duration: 'June 2026',
    mode: 'Remote',
    status: 'Completed',
    domainTag: 'Cybersecurity',
    summary:
      'Completed a structured 30-day applied offensive-security internship evaluating authorized lab environments (testasp.vulnweb.com, Windows 10 VM, TryHackMe Panda KOTH & Basic Pentesting) across Beginner and Intermediate tiers.',
    highlights: [
      'Network and web application security assessment in authorized environments (Nmap SYN/service scans, Gobuster/Dirb directory enumeration).',
      'Security reconnaissance, Wireshark HTTP packet sniffing for plaintext credential exposure, and vulnerability identification.',
      'Intermediate security exercises including hash decoding & encrypted VeraCrypt access, static PE binary analysis (PE Explorer), and controlled Metasploit/msfvenom reverse-shell verification.',
      'Analysis and documentation of security findings with CVSS v3.1 severity scoring.',
      'Preparation of professional technical internship reports and practical remediation recommendations.',
    ],
    tools: ['Kali Linux', 'Nmap', 'Gobuster', 'Wireshark', 'Hydra', 'Hashcat', 'Metasploit', 'PE Explorer', 'VeraCrypt'],
  },
  {
    id: 'innoknowvex-cyber',
    logCode: 'EVT-2026-05A // SEC-INTERN',
    organization: 'Innoknowvex Pvt. Ltd.',
    role: 'Cybersecurity Intern',
    duration: 'May 2026 – July 2026',
    mode: 'Virtual',
    status: 'Completed',
    domainTag: 'Cybersecurity',
    summary:
      'Separate cybersecurity internship completed concurrently during the May – July 2026 term, focused on core security concepts, vulnerability assessment principles, and structured defensive thinking.',
    highlights: [
      'Cybersecurity fundamentals covering CIA triad, threat modeling, and common attack surfaces.',
      'Practical security learning around vulnerability assessment concepts and security hygiene.',
      'Guided exposure to industry-standard security tooling and defensive workflows.',
      'Security-conscious problem-solving applied to software and system configurations.',
    ],
    tools: ['Vulnerability Assessment Concepts', 'Security Fundamentals', 'Risk Analysis'],
    verificationNote:
      'Role scope strictly reflects verified internship completion without fabricating unverified client engagements or external pentesting assignments.',
  },
  {
    id: 'innoknowvex-ai',
    logCode: 'EVT-2026-05B // AI-INTERN',
    organization: 'Innoknowvex Pvt. Ltd.',
    role: 'Artificial Intelligence Intern',
    duration: 'May 2026 – July 2026',
    mode: 'Virtual',
    status: 'Completed',
    domainTag: 'Artificial Intelligence',
    summary:
      'Completed an ISO 9001:2015 certified, MCA-recognized virtual internship dedicated to AI/ML foundations, structured prompt engineering, and practical automation workflows.',
    highlights: [
      'Artificial intelligence and machine learning fundamentals across supervised and applied paradigms.',
      'Prompt engineering and AI-assisted development workflows across multiple AI platforms.',
      'Exploration of intelligent automation patterns for technical problem-solving.',
      'Technical research, synthesis, and analysis accelerated via AI platforms.',
      'Focus on responsible, transparent, and practical applications of artificial intelligence.',
    ],
    tools: ['Prompt Engineering', 'AI-Assisted Workflows', 'LLMs', 'DeepSeek', 'Applied AI Research'],
  },
];

/**
 * Distinguishes independently proficient core skills from technologies applied inside specific projects.
 */
export const CAPABILITY_GROUPS: CapabilityGroup[] = [
  {
    domain: 'Cybersecurity & Security Engineering',
    tagline: 'Reconnaissance, cryptographic auditing, and defensive software design.',
    accent: 'emerald',
    coreProficiencies: [
      'Nmap & Service Fingerprinting',
      'Burp Suite & Web App Testing',
      'Wireshark Packet Analysis',
      'Metasploit Framework & Hydra',
      'Gobuster & Directory Enumeration',
      'Hashcat & John the Ripper',
      'Vulnerability Assessment & CVSS',
      'Kali Linux / Virtualized Labs',
    ],
    appliedProjectStack: [
      'Argon2id & bcrypt KDFs',
      'HaveIBeenPwned K-Anonymity API',
      'zxcvbn Entropy & OSINT Blacklists',
      'SHA-256 Report Attestation',
      'Protected-Process BSOD Whitelisting',
      'NIST SP 800-63B & OWASP ASVS Mapping',
    ],
  },
  {
    domain: 'Systems & Full-Stack Software Engineering',
    tagline: 'Low-latency telemetry backends, REST APIs, and responsive client delivery.',
    accent: 'cyan',
    coreProficiencies: [
      'Python (3.11+)',
      'Java',
      'C / C++',
      'SQL & Relational Modeling',
      'HTTP, REST APIs & AJAX',
      'HTML5 & CSS3',
      'Git & GitHub Version Control',
      'Linux & Windows Environments',
    ],
    appliedProjectStack: [
      'React & Next.js (App Router)',
      'Node.js & Express.js',
      'Flask & Streamlit',
      'Tailwind CSS & Chart.js',
      'psutil, threading & deque',
      'Docker & pytest',
      'ReportLab & fpdf2 PDF Engines',
      'MongoDB, Supabase & Firebase',
    ],
  },
  {
    domain: 'Artificial Intelligence & Applied Solutions',
    tagline: 'Computer vision pipelines, accessibility tooling, and AI-assisted workflows.',
    accent: 'violet',
    coreProficiencies: [
      'Prompt Engineering',
      'AI-Assisted Development',
      'LLM Workflow Design',
      'Technical AI Research & Synthesis',
      'Responsible AI Evaluation',
    ],
    appliedProjectStack: [
      'OpenCV (Facial & Eye Tracking)',
      'CNN Fatigue Classification Concepts',
      'EAR & PERCLOS Metrics',
      'Android Kotlin / Java Speech APIs',
      'RAG & Multi-Agent Architecture (R&D)',
      'OR-Tools Constraint Solving (R&D)',
    ],
  },
];

export const RESEARCH_INITIATIVES: ResearchInitiative[] = [
  {
    id: 'cyberwave',
    name: 'CYBERWAVE',
    subtitle: 'Multi-Organization Cybersecurity Intelligence & Security Improvement Platform',
    status: 'Research and Development',
    domain: 'Security Intelligence / Multi-Tenant Risk Posture',
    overview:
      'An exploratory R&D initiative designing a unified cybersecurity intelligence workspace where organizations can track vulnerability findings, security posture baselines, and prioritized remediation roadmaps.',
    plannedArchitecture: [
      'Multi-organization tenant isolation for security posture tracking and remediation logs',
      'Structured vulnerability intake and CVSS-aligned risk prioritization workflows',
      'Automated compliance mapping and executive security improvement reporting',
    ],
    proposedStack: ['Python', 'FastAPI / REST Services', 'PostgreSQL', 'React', 'Security Telemetry Adapters'],
    distinctionNote: 'Active R&D concept — excluded from completed project metrics.',
  },
  {
    id: 'campusos-ai',
    name: 'CampusOS AI',
    subtitle: 'Agentic AI-Powered Institutional Operations & Administration Platform',
    status: 'Research and Development',
    domain: 'Agentic AI / Deterministic Rules & Optimization',
    overview:
      'A blueprint-stage multi-tenant SaaS operations layer for colleges combining a supervisor/orchestrator agent pattern, tenant-scoped RAG over institutional handbooks, deterministic placement eligibility rules, and constraint-based timetable generation.',
    plannedArchitecture: [
      'Supervisor + bounded specialized agents (Knowledge RAG, Placement Eligibility, Timetable, Brochure/Report)',
      'LLM handles intent & structured extraction; deterministic Python & Google OR-Tools CP-SAT handle rules and schedules',
      'Strict tenant isolation (PostgreSQL Row-Level Security), human-in-the-loop approval gates, and full audit logging',
    ],
    proposedStack: ['Next.js / React', 'Python + FastAPI', 'LangGraph', 'PostgreSQL + pgvector', 'Google OR-Tools', 'Docker'],
    distinctionNote: 'Architectural blueprint (Dec 2026) — excluded from completed project metrics.',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'cisco-net-sec',
    issuer: 'Cisco',
    title: 'Networking Basics and Security',
    domain: 'Networking & Security',
    verifiedSource: 'Supplied Résumé',
  },
  {
    id: 'cisco-intro-cyber',
    issuer: 'Cisco',
    title: 'Introduction to Cybersecurity',
    domain: 'Cybersecurity Foundations',
    verifiedSource: 'Supplied Résumé',
  },
  {
    id: 'mongodb-basics',
    issuer: 'MongoDB',
    title: 'Full Basics Certification',
    domain: 'NoSQL Databases',
    verifiedSource: 'Supplied Résumé',
  },
  {
    id: 'nptel-cloud',
    issuer: 'NPTEL',
    title: 'Cloud Computing',
    domain: 'Cloud Infrastructure',
    verifiedSource: 'Supplied Résumé',
  },
  {
    id: 'nptel-dl',
    issuer: 'NPTEL',
    title: 'Fundamentals of Deep Learning',
    domain: 'Artificial Intelligence',
    verifiedSource: 'Supplied Résumé',
  },
];

export const CTF_HIGHLIGHTS = [
  {
    title: 'TryHackMe — 30+ Rooms Completed',
    detail: 'Hands-on offensive & defensive labs spanning network enumeration, web exploitation, privilege escalation, and King of the Hill (Panda KOTH, Basic Pentesting).',
    tag: 'THM // 30+ ROOMS',
  },
  {
    title: '8+ Competitive CTF Events',
    detail: 'Applied cryptography, OSINT investigation, packet forensics, binary entry-point inspection, and web vulnerability triage under timed competition constraints.',
    tag: 'CTF // 8+ EVENTS',
  },
  {
    title: 'Structured Security Reporting',
    detail: 'Translating technical findings into reproducible proof-of-concept evidence, CVSS v3.1 risk scoring, and actionable remediation checklists.',
    tag: 'AUDIT // CVSS + REMEDIATION',
  },
];
