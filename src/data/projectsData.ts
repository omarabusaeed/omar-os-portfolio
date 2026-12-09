export type ProjectFilterCategory =
  | 'All Projects'
  | 'Cybersecurity'
  | 'Artificial Intelligence'
  | 'Systems Engineering'
  | 'Software Development'
  | 'Social Impact'
  | 'Client Projects';

export type ProjectClassification =
  | 'Flagship Engineering Project'
  | 'Applied Engineering Project'
  | 'Real-World Client Solution';

export type InteractiveDemoType =
  | 'nexus-telemetry'
  | 'hash-sentinel'
  | 'voice-assist'
  | 'drowsiness-cv'
  | 'fitness-tracker'
  | 'safe-place-chennai'
  | 'client-caredent'
  | 'client-mehendi';

export interface CaseStudyContent {
  overview: string;
  problemStatement: string;
  solution: string;
  keyFeatures: string[];
  architecture: string[];
  challenges: string[];
  outcomes: string[];
  integrityNote?: string;
}

export interface ProjectEntry {
  id: string;
  code: string;
  slug: string;
  name: string;
  title: string;
  shortSubtitle: string;
  categoryLabel: string;
  classification: ProjectClassification;
  filterCategories: Exclude<ProjectFilterCategory, 'All Projects'>[];
  summary: string;
  techStack: string[];
  interactiveType: InteractiveDemoType;
  liveUrl?: string;
  githubUrl?: string;
  desktopScreenshot?: string;
  mobileScreenshot?: string;
  accentColor: 'emerald' | 'cyan' | 'violet' | 'amber' | 'rose';
  isClientFeatured?: boolean;
  clientBusinessCategory?: string;
  caseStudy: CaseStudyContent;
}

export const FILTER_CATEGORIES: ProjectFilterCategory[] = [
  'All Projects',
  'Cybersecurity',
  'Artificial Intelligence',
  'Systems Engineering',
  'Software Development',
  'Social Impact',
  'Client Projects',
];

/**
 * Single shared source of truth for all 8 completed projects
 * (3 Flagship Engineering + 3 Applied Engineering + 2 Real-World Client Solutions).
 */
export const PROJECTS_ARCHIVE: ProjectEntry[] = [
  {
    id: 'nexus-pro',
    code: 'PROJECT 01',
    slug: 'nexus-pro',
    name: 'NEXUS PRO',
    title: 'Real-Time CPU Telemetry & Process Intelligence Dashboard',
    shortSubtitle: 'Sub-millisecond system telemetry, Z-score anomaly detection & Hardware Digital Twin',
    categoryLabel: 'Systems Engineering / Security Monitoring',
    classification: 'Flagship Engineering Project',
    filterCategories: ['Systems Engineering', 'Cybersecurity', 'Software Development'],
    summary:
      'Real-time system intelligence dashboard monitoring CPU cores, process behavior, context switches, and health scoring with a multithreaded daemon sampler, Z-score anomaly engine, Hardware Digital Twin, and protected-process countermeasures.',
    techStack: ['Python', 'Flask', 'psutil', 'threading', 'deque', 'Chart.js', 'JavaScript', 'ReportLab'],
    interactiveType: 'nexus-telemetry',
    liveUrl: 'https://nexus-cpu-analyzer.vercel.app/',
    githubUrl: 'https://github.com/omarabusaeed',
    accentColor: 'emerald',
    caseStudy: {
      overview:
        'NEXUS PRO is a Windows system monitoring and process intelligence web application engineered in Python (Flask + psutil) and Vanilla JavaScript/Chart.js. It transforms raw kernel counters into actionable telemetry, statistical anomaly detection, and safe rogue-process remediation.',
      problemStatement:
        'Conventional monitoring dashboards and heavy frameworks (such as an earlier Plotly Dash prototype taking ~6 s to load and freezing during interval callbacks) introduce UI lag and observer bias when polling 200+ OS processes on demand.',
      solution:
        'Migrated to a lightweight Flask REST architecture paired with a dedicated background daemon sampler thread writing into fixed-size thread-safe collections.deque(maxlen=300) buffers guarded by threading.Lock(). Frontend SPA tabs switch in 0 ms and consume pre-computed telemetry snapshots in under 1 ms.',
      keyFeatures: [
        'Real-time CPU, RAM, swap, disk, and network telemetry via background psutil daemon thread',
        'Thread-safe circular buffers (deque maxlen=300) with data_lock and proc_lock mutexes',
        'Statistical Z-score anomaly detection (Z = (X - μ) / σ > 2.6) over a 20-sample moving baseline',
        'Weighted System Health Score engine: 100 - (CPU_Load × 0.6) - (RAM_Usage × 0.4)',
        'Hardware Digital Twin visualizing physical cores, logical SMT threads, thermal states, and L3 Cache Ring Bus',
        'Smart Countermeasures identifying non-essential resource hogs behind a PROTECTED_PROCESSES BSOD guard & self-PID/PPID check',
        'In-memory CSV, JSON, and ReportLab executive PDF report generation (BytesIO / StringIO)',
      ],
      architecture: [
        'OS Kernel -> psutil calibrated 0.5s/1s delta sampler -> threading.Lock() -> deque(maxlen=300)',
        'Flask threaded=True REST API (/api/metrics, /api/processes, /api/countermeasures, /api/hardware-twin, /api/anomalies, /api/export-*)',
        'Zero-build Vanilla ES6+ SPA (9 DOM tabs) + local Chart.js 4.4.2 (205 KB offline bundle)',
      ],
      challenges: [
        'Eliminating Plotly Dash 15 MB bundle overhead (~6 s initial load) — dropped load time to under 0.1 s (<0.08 s reported).',
        'Preventing observer bias and first-call 0% readings by priming psutil tick baselines on server boot and caching process scans every 1.4 s.',
        'Ensuring Windows compatibility by removing unsupported psutil.sensors_temperatures() and guarding against None cpu_count() in VMs.',
        'Preventing Blue Screen of Death (BSOD) via an explicit PROTECTED_PROCESSES whitelist (csrss.exe, lsass.exe, wininit.exe, services.exe, explorer.exe) and explicit user confirmation.',
      ],
      outcomes: [
        'Reduced dashboard initial load time from ~6 s (Plotly Dash) to under 0.1 s.',
        'Served REST API telemetry responses in sub-millisecond (<1 ms) latency from pre-sampled memory buffers.',
        'Delivered full multi-format audit export (CSV, JSON, ReportLab PDF) with zero temporary disk files.',
      ],
      integrityNote: 'Interactive preview on this portfolio uses clearly labeled simulated telemetry data.',
    },
  },
  {
    id: 'hashsentinel',
    code: 'PROJECT 02',
    slug: 'hashsentinel',
    name: 'HashSentinel',
    title: 'Password Hash Security & Vulnerability Assessment Platform',
    shortSubtitle: '6-workspace cryptographic auditing, K-Anonymity breach screening & Argon2id benchmarking',
    categoryLabel: 'Cybersecurity / Cryptography',
    classification: 'Flagship Engineering Project',
    filterCategories: ['Cybersecurity', 'Software Development'],
    summary:
      'Modular six-workspace password security platform evaluating credential entropy, targeted OSINT name exposure, K-Anonymity breach screening across 10.4B+ records, adaptive KDF benchmarking, hash deconstruction, and compliance-ready PDF attestation.',
    techStack: ['Python', 'Streamlit', 'Docker', 'Argon2id', 'bcrypt', 'scrypt', 'zxcvbn', 'fpdf2', 'pytest'],
    interactiveType: 'hash-sentinel',
    liveUrl: 'https://hashsentinel.streamlit.app/',
    githubUrl: 'https://github.com/omarabusaeed',
    accentColor: 'cyan',
    caseStudy: {
      overview:
        'HashSentinel bridges the gap between human credential patterns and backend cryptographic storage design. Built across six modular Streamlit workspaces, it audits password strength, deconstructs unknown hashes, proves salt resistance visually, and generates SHA-256 attested compliance reports.',
      problemStatement:
        'Traditional password meters give false confidence for predictable OSINT patterns (e.g., Name#Year!), while many backends still misuse fast integrity digests (MD5, SHA-1, unsalted SHA-256) that modern GPU clusters crack at hundreds of billions of hashes per second.',
      solution:
        'Combined Dropbox zxcvbn pattern matching with a custom OSINT personal-name dictionary and privacy-preserving HaveIBeenPwned K-Anonymity queries (transmitting only the 5-character SHA-1 prefix), alongside live comparisons of Argon2id (m=64 MB, t=2, p=1), bcrypt (cost 12), and scrypt (N=16384).',
      keyFeatures: [
        '6 modular workspaces: Security Dashboard, Password & Name Checker, Hash Generator/Converter, Hash Inspector, Visual Salt Proof, and Audit Report Engine',
        'Theoretical keyspace entropy H = L · log2(N) plus zxcvbn realistic crack-time modeling',
        'Custom OSINT name-detection engine penalizing regional/personal identifiers',
        'Privacy-preserving HaveIBeenPwned lookup across 10.4B+ breached records using 5-char SHA-1 prefix K-Anonymity',
        'Hash Inspector extracting embedded salts & cost factors and mapping to Hashcat (-m) and John the Ripper (--format=) modes',
        'Compliance-ready 3-page PDF audit reports (fpdf2) with SHA-256 verification checksum aligned with NIST SP 800-63B and OWASP ASVS v4.0',
        'Docker containerization and automated pytest test validation',
      ],
      architecture: [
        'Streamlit dark-slate multi-workspace UI -> Cryptography Engine (argon2-cffi, bcrypt, hashlib)',
        'Heuristics Layer (zxcvbn + data/common_names.txt + K-Anonymity TLS prefix lookup)',
        'Audit Engine (fpdf2 vector PDF + 90-day phased remediation roadmap + SHA-256 checksum)',
      ],
      challenges: [
        'Screening against breached credential corpuses without exposing plaintext passwords or full hashes over the network.',
        'Demonstrating realistic GPU cracking exposure (e.g., 8x RTX 4090 benchmark math: ~360 GH/s MD5 vs ~16 kH/s Argon2id) safely in a web assessment tool without hanging the host.',
      ],
      outcomes: [
        'Containerized with Docker and verified with automated pytest suites.',
        'Delivered compliance-ready audit outputs mapped to NIST SP 800-63B, OWASP ASVS v4.0, CIS Controls v8.0, and PCI DSS 4.0.',
      ],
      integrityNote:
        'Portfolio demonstration uses safe preset test strings only — never collects, stores, or transmits visitor passwords.',
    },
  },
  {
    id: 'voice-assist',
    code: 'PROJECT 03',
    slug: 'voice-assist',
    name: 'Voice Assist',
    title: 'AI-Assisted Android Accessibility Communication Application',
    shortSubtitle: 'Real-time local Speech-to-Text captioning, Text-to-Speech & sign-language UI concept',
    categoryLabel: 'Artificial Intelligence / Android / Accessibility',
    classification: 'Flagship Engineering Project',
    filterCategories: ['Artificial Intelligence', 'Software Development', 'Social Impact'],
    summary:
      'Accessibility-focused Android application built in Kotlin and Java to empower individuals with hearing and speech impairments through real-time Speech-to-Text captioning, Text-to-Speech voice synthesis, and an exploratory sign-language UI concept.',
    techStack: ['Android Studio', 'Kotlin', 'Java', 'Android SpeechRecognizer', 'TextToSpeech API', 'NLP Concepts'],
    interactiveType: 'voice-assist',
    githubUrl: 'https://github.com/omarabusaeed',
    accentColor: 'violet',
    caseStudy: {
      overview:
        'Voice Assist is an assistive communication Android application designed to bridge real-time conversation gaps for users with hearing or speech impairments by combining live local microphone Speech-to-Text captioning with rapid Text-to-Speech responses.',
      problemStatement:
        'Standard phone calls and face-to-face communication tools rarely provide low-friction, bidirectional text-and-voice assistance tailored for users who need both instant captions and synthesized spoken output.',
      solution:
        'Built a dedicated Android accessibility workflow integrating Android SpeechRecognizer and TextToSpeech APIs around an accessible high-contrast UI, alongside a proposed sign-language visualization module for future NLP expansion.',
      keyFeatures: [
        'Implemented: Real-time local microphone Speech-to-Text live captioning',
        'Implemented: Instant Text-to-Speech spoken response output and quick-reply presets',
        'Implemented: Accessibility-focused high-contrast Android UI and communication integration',
        'Proposed Enhancement: Sign-language visualization concept driven by NLP/gesture mapping',
      ],
      architecture: [
        'Android UI Layer (Kotlin / Java Accessibility Activities)',
        'Audio Input Pipeline -> Android SpeechRecognizer (local device microphone capture)',
        'Response Pipeline -> Android TextToSpeech Engine -> Device Speaker / Assistive Output',
      ],
      challenges: [
        'Android OS audio capture restrictions: modern Android security policies restrict third-party apps from directly capturing remote uplink/downlink cellular call audio streams without privileged system/telecom roles; implemented capture therefore relies on local microphone audio and accessibility-compliant input paths.',
        'Minimizing latency between speech recognition partial results and readable caption rendering.',
      ],
      outcomes: [
        'Delivered a working Android accessibility prototype with bidirectional STT captioning and TTS synthesis.',
        'Clearly scoped implemented local-mic capabilities separately from proposed sign-language NLP enhancements.',
      ],
      integrityNote:
        'Explicitly distinguishes implemented Android STT/TTS features from proposed sign-language visualization and documents Android remote-call audio capture restrictions accurately.',
    },
  },
  {
    id: 'driver-drowsiness',
    code: 'PROJECT 04',
    slug: 'driver-drowsiness-detection',
    name: 'Driver Drowsiness Detection',
    title: 'Real-Time AI-Based Driver Safety System',
    shortSubtitle: 'Computer vision facial landmark tracking, EAR/PERCLOS fatigue monitoring & alerts',
    categoryLabel: 'Artificial Intelligence / Computer Vision / Automotive Safety',
    classification: 'Applied Engineering Project',
    filterCategories: ['Artificial Intelligence', 'Software Development'],
    summary:
      'Computer vision driver safety system designed using Python, OpenCV, Eye Aspect Ratio (EAR), PERCLOS, and CNN concepts to detect visual fatigue indicators in real time and trigger audio/visual wake alerts.',
    techStack: ['Python', 'OpenCV', 'Computer Vision', 'CNN', 'EAR', 'PERCLOS', 'Machine Learning'],
    interactiveType: 'drowsiness-cv',
    accentColor: 'amber',
    caseStudy: {
      overview:
        'Based on the Drivers_Drowsiness_Detection_Presentation technical specification, this system monitors driver facial and eye cues through an onboard visible or infrared camera to detect early signs of fatigue and trigger immediate audio/visual warnings.',
      problemStatement:
        'Drowsy driving contributes to severe road accidents across commercial fleets and personal vehicles, yet many vehicles lack affordable, contactless fatigue monitoring.',
      solution:
        'Designed a real-time computer vision pipeline combining OpenCV facial/eye tracking, geometric Eye Aspect Ratio (EAR) & PERCLOS (percentage of eyelid closure) calculations, and a CNN classification approach to drive low-latency audio/visual alerts.',
      keyFeatures: [
        'Contactless visible or infrared camera-based driver monitoring',
        'Facial and eye region tracking with OpenCV',
        'Eye Aspect Ratio (EAR) geometric blink/closure measurement',
        'PERCLOS-based sustained fatigue assessment over sliding time windows',
        'CNN-based eye-state classification architecture',
        'Real-time audio and visual driver alert triggers',
      ],
      architecture: [
        'Camera Frame Stream -> OpenCV Face & Eye ROI Detection',
        'Feature Extraction (EAR + PERCLOS window metrics) & CNN Eye-State Classifier',
        'Fatigue Threshold Decision Logic -> Audio Alarm + Dashboard Visual Warning',
      ],
      challenges: [
        'Handling varied cabin lighting conditions (daylight vs nighttime infrared illumination).',
        'Distinguishing natural brief blinks from sustained microsleep closure frames using PERCLOS thresholds.',
      ],
      outcomes: [
        'Defined end-to-end computer vision architecture adaptable to commercial vehicle fleets, logistics, personal vehicles, and automotive safety integrators.',
      ],
      integrityNote:
        'Interactive preview provides an illustrative facial landmark & EAR/PERCLOS simulation. Does not claim certified automotive safety compliance or unverified empirical prevention rates.',
    },
  },
  {
    id: 'fitness-health-tracker',
    code: 'PROJECT 05',
    slug: 'fitness-health-tracker',
    name: 'Fitness Health Tracker',
    title: 'Personalized Fitness Management & Progress Analytics Platform',
    shortSubtitle: 'BMI-driven wellness tracking, weekly check-ins, workout logs & progress charts',
    categoryLabel: 'Software Development / Health Technology / Data Analytics',
    classification: 'Applied Engineering Project',
    filterCategories: ['Software Development', 'Artificial Intelligence'],
    summary:
      'Personalized fitness and health management platform designed around user profiles, height/weight weekly check-ins, BMI calculation, bulking/cutting goal status, workout/dietary logs, and visual progress analytics.',
    techStack: ['React', 'Node.js', 'Express.js', 'REST APIs', 'Database Storage', 'Data Visualization'],
    interactiveType: 'fitness-tracker',
    accentColor: 'emerald',
    caseStudy: {
      overview:
        'Grounded in the Fitness-Health-Tracker-Your-Personalized-Health-Companion presentation, this platform organizes fitness onboarding, weekly body-metric check-ins, BMI tracking, workout/diet logs, and trend charts into a unified personal health companion.',
      problemStatement:
        'Individuals pursuing fitness goals often struggle with generic one-size-fits-all advice, fragmented spreadsheets, and inconsistent progress tracking.',
      solution:
        'Designed a structured full-stack architecture (React + Node.js/Express REST APIs + persistent database) centered on simple 1x weekly check-ins (height, weight, bulking/cutting status) that compute BMI and drive tailored wellness plans and trend charts.',
      keyFeatures: [
        'User onboarding with personalized fitness profiles and goal preferences (bulking / cutting / maintenance)',
        'Weekly check-ins logging Height, Weight, and Goal Status with instant BMI computation',
        'Interactive progress-over-time visualization for weight and BMI trends',
        'Workout logs (exercises, sets/reps) and dietary history review',
        'Planned roadmap items clearly scoped: advanced AI recommendations, wearable/smartwatch sync, cloud scaling & encrypted storage',
      ],
      architecture: [
        'React SPA Dashboard -> Express.js REST API Endpoints',
        'BMI & Goal Computation Layer -> Structured User Metrics & History Database',
        'Analytics Visualization Layer -> Weight, BMI & Workout Trend Charts',
      ],
      challenges: [
        'Keeping weekly check-in friction minimal (3 core inputs) while supporting historical comparison charts.',
        'Clearly separating core implemented/designed web tracking scope from future roadmap capabilities (wearable sync, advanced AI, mobile launch).',
      ],
      outcomes: [
        'Established a cohesive full-stack architecture and interactive analytics preview for personalized fitness tracking.',
      ],
      integrityNote:
        'Clearly distinguishes core web tracking design from planned roadmap enhancements (wearable sync, advanced AI). Not a medically validated diagnostic platform.',
    },
  },
  {
    id: 'safe-place-chennai',
    code: 'PROJECT 06',
    slug: 'womens-safety-companion',
    name: "Women's Safety Companion",
    title: 'Safe Place Finder — Chennai',
    shortSubtitle: 'Location-based Chennai neighborhood explorer, category filter & Google Maps hooks',
    categoryLabel: 'Social Impact / Web Development / Location-Based Services',
    classification: 'Applied Engineering Project',
    filterCategories: ['Social Impact', 'Software Development'],
    summary:
      'Client-side location-based web directory built in HTML, CSS, and JavaScript to explore 40 public facilities across 10 Chennai neighborhoods with area autocomplete, category filtering, input sanitization, and Google Maps marker hooks.',
    techStack: ['HTML5', 'CSS3', 'Vanilla JavaScript', 'Google Maps JS API (Configured)', 'Input Validation'],
    interactiveType: 'safe-place-chennai',
    accentColor: 'rose',
    caseStudy: {
      overview:
        'Safe Place Finder — Chennai is a responsive single-file web application (index.html) enabling users to search and filter a structured client-side dataset of 40 places across 10 Chennai neighborhoods.',
      problemStatement:
        'Exploring nearby public, commercial, educational, recreational, and transit spots across specific Chennai neighborhoods quickly in a lightweight browser tool without heavy dependencies.',
      solution:
        'Implemented an accessible HTML5 search form with HTML <datalist> autocomplete across 10 Chennai areas, strict alphabetic input validation (/^[a-zA-Z\\s]+$/), HTML escaping (escapeHTML) against DOM XSS, 7 category filters, and Google Maps marker/InfoWindow rendering.',
      keyFeatures: [
        'Location search with <datalist> autocomplete across 10 Chennai areas (Adyar, Besant Nagar, T Nagar, Mylapore, Anna Nagar, Velachery, Guindy, Egmore, Marina Beach, Kotturpuram)',
        'Case-insensitive partial area matching across ~40 structured entries (4 per area)',
        '7 categories: Healthcare, Recreational, Religious, Educational, Commercial, Residential, Transportation',
        'Input regex validation and custom escapeHTML() XSS sanitization before DOM insertion',
        'Google Maps JavaScript API integration structure with coordinate markers and InfoWindows (requires API key configuration)',
      ],
      architecture: [
        'Static HTML5/CSS3 Responsive Container -> Client-Side safePlacesDatabase Array (40 entries)',
        'Form Validation + Filter Engine -> Sanitized Result Cards + initResultMap() Marker Hook',
      ],
      challenges: [
        'Preventing client-side XSS when reflecting user query strings and dataset fields into result cards via explicit escapeHTML() encoding.',
        'Prototype HTML currently relies on placeholder contact numbers, placeholder image URLs, and a YOUR_API_KEY script placeholder.',
      ],
      outcomes: [
        'Delivered a responsive, dependency-free neighborhood explorer prototype.',
      ],
      integrityNote:
        'Prototype dataset contains placeholder contact numbers/images and requires a Google Maps API key for live map tiles. Does not guarantee physical safety or provide live emergency response.',
    },
  },
  {
    id: 'caredent',
    code: 'PROJECT 07',
    slug: 'caredent',
    name: 'CareDent',
    title: 'CareDent — Dental Equipment & Clinical Solutions Website',
    shortSubtitle: 'Commercial B2B dental equipment catalogue, service workflows & quotation portal',
    categoryLabel: 'Client Project / Business Website / Web Development',
    classification: 'Real-World Client Solution',
    filterCategories: ['Client Projects', 'Software Development'],
    summary:
      'Production commercial website developed for Care Dent (Mugalivakkam, Chennai) — showcasing dental chairs (Gamma Series), imaging & sterilization equipment, technical installation/repair services, pre-installation guides, order tracking, and WhatsApp/quote workflows.',
    techStack: ['React', 'Vite', 'Custom CSS', 'Inter Typography', 'WhatsApp Integration', 'Google Analytics'],
    interactiveType: 'client-caredent',
    liveUrl: 'https://www.caredent.net/',
    desktopScreenshot: '/screenshots/caredent-desktop.png',
    mobileScreenshot: '/screenshots/caredent-mobile.png',
    accentColor: 'cyan',
    isClientFeatured: true,
    clientBusinessCategory: 'Medical & Dental Equipment B2B',
    caseStudy: {
      overview:
        'CareDent (caredent.net) is a multi-route commercial web application built for a Chennai-based dental equipment supplier and engineering service provider led by Mr. Sivakumar (30+ years industry experience).',
      problemStatement:
        'Dental clinics purchasing chairs, X-ray units, compressors, and autoclaves need more than a static product brochure — they need confidence in site readiness, certified installation, spare parts availability, and fast quotation/service contact.',
      solution:
        'Engineered a high-trust clinical navy (#172554) and crisp white React + Vite web experience structured around end-to-end engineering credibility: product series exploration, 6 technical service categories, a 5-step site-survey-to-handover workflow, clinical setup guides, order tracking, and direct WhatsApp/quote conversion.',
      keyFeatures: [
        'Dedicated public routes: Home, About, Products (/products, /products/gamma, /products/gamma-overhanging, /products/gamma-premium), Services (/services, /services/pre-installation), Gallery, Guides (/guides, /dental-clinic-setup, /dental-chair-service-chennai), Track Order, Contact, and Login',
        'Flagship Gamma Series dental chair showcase with specs and direct Get Quote / Details actions',
        '6-pillar Services & Support matrix (Pre-Installation Survey, Installation, Routine Maintenance, Breakdown Repair, Remote Support, Safety Inspection)',
        '5-step transparent buying & engineering handover journey',
        'Direct WhatsApp support/enquiry deep links, direct phone CTA (+91 94441 53599), and Request Quote workflows',
      ],
      architecture: [
        'React + Vite bundled SPA (/assets/index-*.js + index-*.css) with self-hosted Inter font subsets',
        'Client-side multi-page routing + OpenGraph/SEO metadata + Google Analytics (gtag)',
      ],
      challenges: [
        'Balancing rich technical specifications and multi-category clinical offerings with immediate clarity for busy clinic owners.',
        'Integrating direct WhatsApp and telephone escalation paths naturally across hero, service, and footer touchpoints.',
      ],
      outcomes: [
        'Successfully deployed live production commercial site at https://www.caredent.net/ serving Tamil Nadu dental clinics.',
      ],
      integrityNote:
        'Case study strictly reflects publicly observable UI, routes, and verified frontend stack (React + Vite) without claiming unverified backend internals or invented business metrics.',
    },
  },
  {
    id: 'chennai-mehendi-art',
    code: 'PROJECT 08',
    slug: 'chennai-mehendi-art',
    name: 'Chennai Mehendi Art',
    title: 'Chennai Mehendi Art — Creative Business Website',
    shortSubtitle: 'Editorial bridal henna brand experience, pricing packages, filterable gallery & booking flows',
    categoryLabel: 'Client Project / Creative Business / Web Development',
    classification: 'Real-World Client Solution',
    filterCategories: ['Client Projects', 'Software Development'],
    summary:
      'Production Next.js creative business website deployed on Vercel for Shahira Mehendi (Chennai Mehendi Art) — combining organic botanical brand aesthetics with tiered bridal packages, guest pricing matrices, a 6-category filterable gallery, and appointment booking/WhatsApp enquiry flows.',
    techStack: ['Next.js (App Router)', 'React', 'Tailwind CSS', 'Vercel', 'WhatsApp Integration'],
    interactiveType: 'client-mehendi',
    liveUrl: 'https://chennaimehendiart.vercel.app/',
    desktopScreenshot: '/screenshots/mehendi-desktop.png',
    mobileScreenshot: '/screenshots/mehendi-mobile.png',
    accentColor: 'emerald',
    isClientFeatured: true,
    clientBusinessCategory: 'Creative Studio & Bridal Services',
    caseStudy: {
      overview:
        'Chennai Mehendi Art (chennaimehendiart.vercel.app) is a bespoke creative business web platform built for Shahira Mehendi in George Town, Chennai, showcasing organic bridal and event henna artistry.',
      problemStatement:
        'Creative service businesses often rely solely on scattered social media DMs, making it hard for brides and event hosts to compare package tiers, browse categorized designs, and submit structured booking enquiries.',
      solution:
        'Designed and deployed a warm ivory (#FAF9F6) and botanical forest-green Next.js application featuring transparent tiered Bridal Packages (₹3,500–₹4,500+), Guest Mehendi pricing (Arabic & Traditional Indian), a filterable Design Gallery (All, Bridal, Arabic, Indian, Festival, Engagement, Baby Shower), and direct booking/WhatsApp flows.',
      keyFeatures: [
        'Tiered Bridal Packages (Packages 1–3) with coverage breakdown and query-linked /booking routes',
        'Party & Guest Mehendi pricing matrix split across Arabic and Traditional Indian motifs',
        'Filterable 6-category Design Gallery (Bridal, Arabic, Indian, Festival, Engagement, Baby Shower)',
        'Client testimonial showcase, direct Inquiry form (Name, Phone, Email, Message), and Google Maps studio directions',
        'Persistent WhatsApp ("Chat with Artist"), Instagram, and phone enquiry integration + Login / Admin routes',
      ],
      architecture: [
        'Next.js App Router (Turbopack build) deployed on Vercel with optimized Google font subsetting',
        'Parameterized /booking routes (?type=package&pkg=... and ?type=guest&design=...) connecting package selection to appointment flows',
      ],
      challenges: [
        'Preserving a refined, editorial luxury feel with photography and serif/sans pairing while keeping mobile navigation and booking CTAs fast and accessible.',
      ],
      outcomes: [
        'Successfully deployed live production creative website on Vercel at https://chennaimehendiart.vercel.app/.',
      ],
      integrityNote:
        'All documented sections, pricing tiers, routes, and stack details were directly verified on the live deployed site; no testimonials or financial outcomes are fabricated.',
    },
  },
];
