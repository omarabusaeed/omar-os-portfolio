import { useEffect, useRef, useState } from 'react';
import {
  Award,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  FlaskConical,
  FolderGit2,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
  Shield,
  Terminal,
  Trophy,
} from 'lucide-react';
import {
  CAPABILITY_GROUPS,
  CERTIFICATIONS,
  CTF_HIGHLIGHTS,
  EXPERIENCE_TIMELINE,
  OWNER_PROFILE,
  PROFESSIONAL_METRICS,
  RESEARCH_INITIATIVES,
} from '../data/portfolioData';
import { PROJECTS_ARCHIVE, type ProjectEntry } from '../data/projectsData';

interface TerminalLine {
  id: number;
  type: 'cmd' | 'out' | 'warn' | 'link';
  text: string;
  href?: string;
  actionProject?: ProjectEntry;
}

interface ResearchAchievementsTerminalContactProps {
  terminalInputRef: React.RefObject<HTMLInputElement | null>;
  queuedCommand: { cmd: string; seq: number } | null;
  onOpenProject: (project: ProjectEntry) => void;
  onOpenResume: () => void;
}

const AVAILABLE_COMMANDS = [
  'help',
  'whoami',
  'about',
  'skills',
  'experience',
  'projects',
  'flagship',
  'clients',
  'research',
  'achievements',
  'certifications',
  'stats',
  'contact',
  'github',
  'linkedin',
  'resume',
  'open caredent',
  'open mehendi',
  'sudo hire-omar',
  'clear',
  'exit',
];

export function ResearchAchievementsTerminalContact({
  terminalInputRef,
  queuedCommand,
  onOpenProject,
  onOpenResume,
}: ResearchAchievementsTerminalContactProps) {
  const [lines, setLines] = useState<TerminalLine[]>([
    {
      id: 1,
      type: 'out',
      text: 'OMAR_OS v2.4.0-SEC [Client-Side Safe Simulation Shell — No OS Execution]',
    },
    {
      id: 2,
      type: 'out',
      text: 'Type "help" for available commands or click any quick command chip below.',
    },
  ]);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const [sessionActive, setSessionActive] = useState(true);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Contact composer state (client-side safe mailto / copy)
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [senderMessage, setSenderMessage] = useState('');
  const [contactNotice, setContactNotice] = useState<string | null>(null);

  const scrollBoxRef = useRef<HTMLDivElement | null>(null);
  const nextId = useRef(10);

  const pushLines = (newItems: Omit<TerminalLine, 'id'>[]) => {
    setLines((prev) => [
      ...prev,
      ...newItems.map((item) => ({ ...item, id: ++nextId.current })),
    ]);
  };

  const executeCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;
    const cmd = trimmed.toLowerCase();

    if (!sessionActive && cmd !== 'help' && cmd !== 'whoami' && cmd !== 'clear') {
      setSessionActive(true);
    }

    setHistory((prev) => [trimmed, ...prev.slice(0, 29)]);
    setHistoryIdx(-1);

    if (cmd === 'clear') {
      setLines([]);
      return;
    }

    const out: Omit<TerminalLine, 'id'>[] = [
      { type: 'cmd', text: `omar@omar_os:~$ ${trimmed}` },
    ];

    switch (cmd) {
      case 'help':
        out.push({
          type: 'out',
          text:
            'Available commands:\n' +
            '  whoami          about           skills          experience\n' +
            '  projects        flagship        clients         research\n' +
            '  achievements    certifications  stats           contact\n' +
            '  github          linkedin        resume          open caredent\n' +
            '  open mehendi    sudo hire-omar  clear           exit',
        });
        break;

      case 'whoami':
        out.push({
          type: 'out',
          text: `${OWNER_PROFILE.name} | ${OWNER_PROFILE.identity}\nSlogan: ${OWNER_PROFILE.slogan} | Location: ${OWNER_PROFILE.location}`,
        });
        break;

      case 'about':
        out.push({
          type: 'out',
          text: OWNER_PROFILE.aboutParagraphs.join('\n\n'),
        });
        break;

      case 'skills':
        CAPABILITY_GROUPS.forEach((g) => {
          out.push({
            type: 'out',
            text: `[${g.domain}]\n  Core: ${g.coreProficiencies.join(', ')}\n  Applied Stack: ${g.appliedProjectStack.join(', ')}`,
          });
        });
        break;

      case 'experience':
        out.push({
          type: 'out',
          text: '=== 3 COMPLETED INTERNSHIPS ACROSS 2 ORGANIZATIONS ===',
        });
        EXPERIENCE_TIMELINE.forEach((exp, i) => {
          out.push({
            type: 'out',
            text: `${i + 1}. ${exp.organization} — ${exp.role} (${exp.duration} · ${exp.mode} · ${exp.status})\n   ${exp.summary}`,
          });
        });
        break;

      case 'projects':
        out.push({
          type: 'out',
          text: '=== 8 COMPLETED PROJECTS (6 TECHNICAL + 2 CLIENT) ===',
        });
        PROJECTS_ARCHIVE.forEach((p) => {
          out.push({
            type: 'link',
            text: `${p.code} — ${p.name}: ${p.title} [${p.classification}]`,
            actionProject: p,
          });
        });
        break;

      case 'flagship':
        PROJECTS_ARCHIVE.filter((p) => p.classification === 'Flagship Engineering Project').forEach((p) => {
          out.push({
            type: 'link',
            text: `${p.code} — ${p.name}: ${p.shortSubtitle}`,
            actionProject: p,
          });
          if (p.liveUrl) {
            out.push({
              type: 'link',
              text: `   Live URL -> ${p.liveUrl}`,
              href: p.liveUrl,
            });
          }
        });
        break;

      case 'clients':
        out.push({
          type: 'out',
          text: '=== DEPLOYED CLIENT WEBSITES ===',
        });
        PROJECTS_ARCHIVE.filter((p) => p.classification === 'Real-World Client Solution').forEach((c) => {
          out.push({
            type: 'link',
            text: `Open Live Site -> ${c.name} (${c.liveUrl})`,
            href: c.liveUrl,
          });
          out.push({
            type: 'link',
            text: `Inspect Case Study -> ${c.title}`,
            actionProject: c,
          });
        });
        break;

      case 'research':
        out.push({
          type: 'warn',
          text: '=== R&D LAB (NOT COUNTED AMONG 8 COMPLETED PROJECTS) ===',
        });
        RESEARCH_INITIATIVES.forEach((r) => {
          out.push({
            type: 'out',
            text: `• ${r.name} [${r.status}] — ${r.subtitle}\n  ${r.overview}`,
          });
        });
        break;

      case 'achievements':
        CTF_HIGHLIGHTS.forEach((c) => {
          out.push({ type: 'out', text: `[${c.tag}] ${c.title}\n  ${c.detail}` });
        });
        break;

      case 'certifications':
        CERTIFICATIONS.forEach((cert, i) => {
          out.push({
            type: 'out',
            text: `${i + 1}. ${cert.issuer} — ${cert.title} (${cert.domain})`,
          });
        });
        break;

      case 'stats':
        PROFESSIONAL_METRICS.forEach((m) => {
          out.push({
            type: 'out',
            text: `${String(m.value + m.suffix).padEnd(6, ' ')} ${m.label} (${m.sublabel})`,
          });
        });
        break;

      case 'contact':
        out.push({
          type: 'out',
          text: `Email: ${OWNER_PROFILE.email}\nPhone: ${OWNER_PROFILE.phone}\nLocation: ${OWNER_PROFILE.location}`,
        });
        out.push({ type: 'link', text: 'GitHub: github.com/omarabusaeed', href: OWNER_PROFILE.githubUrl });
        out.push({ type: 'link', text: 'LinkedIn: linkedin.com/in/abu77', href: OWNER_PROFILE.linkedinUrl });
        break;

      case 'github':
        out.push({
          type: 'link',
          text: `Opening GitHub profile -> ${OWNER_PROFILE.githubUrl}`,
          href: OWNER_PROFILE.githubUrl,
        });
        window.open(OWNER_PROFILE.githubUrl, '_blank', 'noopener,noreferrer');
        break;

      case 'linkedin':
        out.push({
          type: 'link',
          text: `Opening LinkedIn profile -> ${OWNER_PROFILE.linkedinUrl}`,
          href: OWNER_PROFILE.linkedinUrl,
        });
        window.open(OWNER_PROFILE.linkedinUrl, '_blank', 'noopener,noreferrer');
        break;

      case 'resume':
        out.push({
          type: 'out',
          text: 'Opening verified OMAR_OS résumé preview modal...',
        });
        out.push({
          type: 'link',
          text: `Download PDF -> ${OWNER_PROFILE.resumeFileName}`,
          href: OWNER_PROFILE.resumePdfUrl,
        });
        onOpenResume();
        break;

      case 'open hashsentinel': {
        const hs = PROJECTS_ARCHIVE.find((p) => p.id === 'hashsentinel');
        if (hs) {
          out.push({
            type: 'link',
            text: `Launching HashSentinel live app -> ${hs.liveUrl}`,
            href: hs.liveUrl,
          });
          out.push({
            type: 'link',
            text: 'Opened HashSentinel Case Study drawer.',
            actionProject: hs,
          });
          onOpenProject(hs);
        }
        break;
      }

      case 'open nexus':
      case 'open nexuspro': {
        const np = PROJECTS_ARCHIVE.find((p) => p.id === 'nexus-pro');
        if (np) {
          out.push({
            type: 'link',
            text: `Launching NEXUS PRO live app -> ${np.liveUrl}`,
            href: np.liveUrl,
          });
          out.push({
            type: 'link',
            text: 'Opened NEXUS PRO Case Study drawer.',
            actionProject: np,
          });
          onOpenProject(np);
        }
        break;
      }

      case 'open caredent': {
        const caredent = PROJECTS_ARCHIVE.find((p) => p.id === 'caredent');
        if (caredent) {
          out.push({
            type: 'link',
            text: `Launching CareDent live website -> ${caredent.liveUrl}`,
            href: caredent.liveUrl,
          });
          out.push({
            type: 'link',
            text: 'Opened CareDent Case Study drawer.',
            actionProject: caredent,
          });
          onOpenProject(caredent);
        }
        break;
      }

      case 'open mehendi': {
        const mehendi = PROJECTS_ARCHIVE.find((p) => p.id === 'chennai-mehendi-art');
        if (mehendi) {
          out.push({
            type: 'link',
            text: `Launching Chennai Mehendi Art live website -> ${mehendi.liveUrl}`,
            href: mehendi.liveUrl,
          });
          out.push({
            type: 'link',
            text: 'Opened Chennai Mehendi Art Case Study drawer.',
            actionProject: mehendi,
          });
          onOpenProject(mehendi);
        }
        break;
      }

      case 'sudo hire-omar':
        out.push({
          type: 'out',
          text:
            '[AUTH GRANTED] Candidate profile verified:\n' +
            '• Cybersecurity + Full-Stack Software + Applied AI\n' +
            '• 3 Completed Internships (ShadowFox + Innoknowvex x2)\n' +
            '• 6 Technical Systems + 2 Deployed Client Websites\n' +
            `• Direct Channel: ${OWNER_PROFILE.email} | ${OWNER_PROFILE.phone}`,
        });
        break;

      case 'exit':
        setSessionActive(false);
        out.push({
          type: 'warn',
          text: 'OMAR_OS shell session suspended. Type "help" or click any command chip to resume.',
        });
        break;

      default:
        out.push({
          type: 'warn',
          text: `Command not found: "${trimmed}". Type "help" to list supported OMAR_OS commands.`,
        });
    }

    pushLines(out);
  };

  useEffect(() => {
    if (queuedCommand && queuedCommand.cmd) {
      executeCommand(queuedCommand.cmd);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [queuedCommand?.seq]);

  useEffect(() => {
    if (scrollBoxRef.current) {
      scrollBoxRef.current.scrollTop = scrollBoxRef.current.scrollHeight;
    }
  }, [lines]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      executeCommand(input);
      setInput('');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length > 0) {
        const next = Math.min(historyIdx + 1, history.length - 1);
        setHistoryIdx(next);
        setInput(history[next]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx > 0) {
        const next = historyIdx - 1;
        setHistoryIdx(next);
        setInput(history[next]);
      } else {
        setHistoryIdx(-1);
        setInput('');
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const lower = input.trim().toLowerCase();
      if (!lower) return;
      const match = AVAILABLE_COMMANDS.find((c) => c.startsWith(lower));
      if (match) setInput(match);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(OWNER_PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !senderMessage.trim()) {
      setContactNotice('Please fill in your name, email, and message before preparing the inquiry.');
      return;
    }
    const subject = encodeURIComponent(`Portfolio Inquiry from ${senderName.trim()}`);
    const body = encodeURIComponent(
      `Name: ${senderName.trim()}\nEmail: ${senderEmail.trim()}\n\n${senderMessage.trim()}`
    );
    window.location.href = `mailto:${OWNER_PROFILE.email}?subject=${subject}&body=${body}`;
    setContactNotice('Prepared safe client-side email draft in your default mail client.');
  };

  return (
    <>
      {/* Section 07 (Hierarchy #9): Research and Development Lab */}
      <section id="research" className="border-b border-slate-800/70 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">
                05 / RESEARCH &amp; DEVELOPMENT LAB
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
                Active R&amp;D Initiatives
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-400">
                Exploratory architectures and blueprint initiatives currently under research and development — tracked separately from the eight completed projects.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 self-start rounded-full border border-cyan-500/35 bg-cyan-500/10 px-3 py-1 font-mono text-[11px] text-cyan-300">
              <FlaskConical className="h-3.5 w-3.5" />
              Separate from 8 Completed Projects
            </span>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {RESEARCH_INITIATIVES.map((item) => (
              <article key={item.id} className="glass-panel rounded-2xl p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-cyan-300">{item.domain}</span>
                  <span className="rounded-md border border-amber-500/35 bg-amber-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase text-amber-300">
                    Status: {item.status}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-2xl font-bold text-white">{item.name}</h3>
                <p className="mt-1 text-sm font-medium text-slate-300">{item.subtitle}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">{item.overview}</p>

                <div className="mt-4 space-y-2 border-t border-slate-800/80 pt-4">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    Planned Architecture &amp; Scope
                  </div>
                  <ul className="space-y-1.5 text-xs text-slate-300">
                    {item.plannedArchitecture.map((arch, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                        <span>{arch}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.proposedStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-slate-800 bg-[#080d14] px-2 py-0.5 font-mono text-[11px] text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-4 rounded-lg border border-slate-800 bg-[#06090e] px-3 py-2 font-mono text-[11px] text-slate-400">
                  {item.distinctionNote}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Hierarchy #10, #11, #12: CTF Achievements, Certifications & GitHub Activity */}
      <section id="credentials" className="border-b border-slate-800/70 bg-[#06090e] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* CTF Achievements */}
            <div className="min-w-0 lg:col-span-5">
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-400">
                06 / CTF &amp; LAB PRACTICE
              </span>
              <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                Competitive Security &amp; TryHackMe
              </h2>
              <div className="mt-6 space-y-4">
                {CTF_HIGHLIGHTS.map((item) => (
                  <div key={item.title} className="glass-panel rounded-xl p-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-emerald-400">
                        <Trophy className="h-3.5 w-3.5" />
                        {item.tag}
                      </span>
                    </div>
                    <h3 className="mt-1.5 font-display text-base font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-300">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications + GitHub */}
            <div className="min-w-0 space-y-8 lg:col-span-7">
              <div>
                <span className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-400">
                  07 / VERIFIED CERTIFICATIONS
                </span>
                <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                  Technical Certifications
                </h2>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {CERTIFICATIONS.map((cert) => (
                    <div
                      key={cert.id}
                      className="glass-panel flex items-start gap-3 rounded-xl p-4"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
                        <Award className="h-4 w-4" />
                      </span>
                      <div>
                        <div className="font-mono text-[10px] uppercase tracking-wider text-emerald-400">
                          {cert.issuer} · {cert.domain}
                        </div>
                        <div className="mt-0.5 text-sm font-semibold text-white">{cert.title}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* GitHub Activity Card (Honest, Zero Fabricated Metrics) */}
              <div className="glass-panel rounded-2xl p-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-700 bg-slate-900 text-white">
                      <Github className="h-6 w-6" />
                    </span>
                    <div>
                      <div className="font-mono text-xs text-emerald-400">GITHUB ENGINEERING PROFILE</div>
                      <h3 className="font-display text-lg font-bold text-white">
                        github.com/{OWNER_PROFILE.githubHandle}
                      </h3>
                    </div>
                  </div>
                  <a
                    href={OWNER_PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-4 py-2 text-xs font-semibold text-emerald-300 transition hover:bg-emerald-500/25"
                  >
                    <FolderGit2 className="h-4 w-4" />
                    Inspect Public GitHub
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
                <p className="mt-4 text-xs leading-relaxed text-slate-300">
                  Public codebases and project engineering spanning Python telemetry backends, cryptographic auditing tooling, Android accessibility workflows, and modern React/Next.js web applications.
                </p>
                <div className="mt-4 grid grid-cols-3 gap-2.5 font-mono text-[11px]">
                  <div className="rounded-lg border border-slate-800 bg-[#080c12] p-2.5 text-slate-300">
                    <span className="block text-[10px] text-slate-500">PRIMARY_LANGS</span>
                    Python · JS/TS · Kotlin
                  </div>
                  <div className="rounded-lg border border-slate-800 bg-[#080c12] p-2.5 text-slate-300">
                    <span className="block text-[10px] text-slate-500">ARCHIVED_BUILDS</span>
                    6 Tech + 2 Client
                  </div>
                  <div className="rounded-lg border border-slate-800 bg-[#080c12] p-2.5 text-slate-300">
                    <span className="block text-[10px] text-slate-500">PRACTICE</span>
                    Docker · pytest · Git
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hierarchy #13: Interactive OMAR_OS Terminal */}
      <section id="terminal" className="border-b border-slate-800/70 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-400">
                08 / INTERACTIVE OMAR_OS SHELL
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
                Interactive Command Terminal
              </h2>
              <p className="mt-1 text-sm text-slate-400">
                Safe client-side simulation shell. Supports Tab autocomplete, Up/Down history, and direct navigation to case studies &amp; live client websites.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] text-emerald-300">
              <Shield className="h-3.5 w-3.5" />
              CLIENT-SIDE SIMULATION ONLY
            </span>
          </div>

          <div className="overflow-hidden rounded-2xl border border-emerald-500/30 bg-[#05080c] shadow-2xl shadow-emerald-950/30">
            <div className="flex items-center justify-between border-b border-slate-800 bg-[#0a0f16] px-4 py-2.5">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-rose-500/80" />
                <span className="h-3 w-3 rounded-full bg-amber-400/80" />
                <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
                <span className="ml-2 flex items-center gap-1.5 font-mono text-xs text-slate-300">
                  <Terminal className="h-3.5 w-3.5 text-emerald-400" />
                  omar@omar_os: ~
                </span>
              </div>
              <span className="font-mono text-[10px] text-slate-500">
                {sessionActive ? 'SESSION: ACTIVE' : 'SESSION: SUSPENDED'}
              </span>
            </div>

            <div
              ref={scrollBoxRef}
              onClick={() => terminalInputRef.current?.focus()}
              className="terminal-scroll-box h-72 overflow-y-auto p-4 font-mono text-xs leading-relaxed sm:h-80 sm:p-5"
            >
              {lines.map((line) => {
                if (line.type === 'cmd') {
                  return (
                    <div key={line.id} className="mt-2 font-semibold text-emerald-400">
                      {line.text}
                    </div>
                  );
                }
                if (line.type === 'warn') {
                  return (
                    <pre key={line.id} className="mt-1 whitespace-pre-wrap text-amber-300">
                      {line.text}
                    </pre>
                  );
                }
                if (line.type === 'link') {
                  if (line.href) {
                    return (
                      <div key={line.id} className="mt-1">
                        <a
                          href={line.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-cyan-300 underline decoration-cyan-500/40 underline-offset-4 hover:text-cyan-200"
                        >
                          {line.text}
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      </div>
                    );
                  }
                  if (line.actionProject) {
                    const proj = line.actionProject;
                    return (
                      <div key={line.id} className="mt-1">
                        <button
                          type="button"
                          onClick={() => onOpenProject(proj)}
                          className="text-left text-emerald-300 underline decoration-emerald-500/40 underline-offset-4 hover:text-emerald-200"
                        >
                          {line.text}
                        </button>
                      </div>
                    );
                  }
                }
                return (
                  <pre key={line.id} className="mt-1 whitespace-pre-wrap text-slate-300">
                    {line.text}
                  </pre>
                );
              })}

              <div className="mt-3 flex items-center gap-2">
                <span className="shrink-0 font-semibold text-emerald-400">omar@omar_os:~$</span>
                <input
                  ref={terminalInputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder='Type a command (e.g. "help", "projects", "clients", "open caredent")'
                  aria-label="OMAR_OS terminal command input"
                  className="w-full bg-transparent text-slate-100 placeholder:text-slate-600 focus:outline-none"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 border-t border-slate-800 bg-[#080c12] px-4 py-3">
              <span className="mr-1 font-mono text-[10px] text-slate-500">QUICK_RUN:</span>
              {[
                'help',
                'whoami',
                'experience',
                'projects',
                'clients',
                'research',
                'stats',
                'open caredent',
                'open mehendi',
                'sudo hire-omar',
                'clear',
              ].map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={() => executeCommand(cmd)}
                  className="rounded border border-slate-800 bg-slate-900/90 px-2 py-1 font-mono text-[11px] text-slate-300 transition hover:border-emerald-500/50 hover:text-emerald-300"
                >
                  {cmd}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Hierarchy #14: Professional Contact Section */}
      <section id="contact" className="bg-[#06090e] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-5">
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-400">
                09 / SECURE CONTACT CHANNEL
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
                Let’s build &amp; secure something impactful.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Open to cybersecurity engineering roles, software development opportunities, AI automation builds, and commercial client web projects.
              </p>

              <div className="mt-6 space-y-3 text-sm">
                <div className="glass-panel flex items-center justify-between rounded-xl p-3.5">
                  <div className="flex items-center gap-3">
                    <Mail className="h-4 w-4 text-emerald-400" />
                    <a href={`mailto:${OWNER_PROFILE.email}`} className="text-slate-200 hover:text-emerald-300">
                      {OWNER_PROFILE.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1 rounded border border-slate-700 px-2 py-1 font-mono text-[10px] text-slate-300 hover:border-emerald-500/40 hover:text-emerald-300"
                  >
                    {copiedEmail ? <CheckCircle2 className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                    {copiedEmail ? 'Copied' : 'Copy'}
                  </button>
                </div>

                <div className="glass-panel flex items-center gap-3 rounded-xl p-3.5 text-slate-200">
                  <Phone className="h-4 w-4 text-emerald-400" />
                  <a href="tel:+919025206916" className="hover:text-emerald-300">
                    {OWNER_PROFILE.phone}
                  </a>
                </div>

                <div className="glass-panel flex items-center gap-3 rounded-xl p-3.5 text-slate-300">
                  <MapPin className="h-4 w-4 text-emerald-400" />
                  <span>{OWNER_PROFILE.location}</span>
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={OWNER_PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-800 bg-slate-900/70 px-3 py-2.5 text-xs font-medium text-slate-200 transition hover:border-emerald-500/40 hover:text-emerald-300"
                  >
                    <Github className="h-4 w-4" />
                    GitHub
                  </a>
                  <a
                    href={OWNER_PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-800 bg-slate-900/70 px-3 py-2.5 text-xs font-medium text-slate-200 transition hover:border-emerald-500/40 hover:text-emerald-300"
                  >
                    <Linkedin className="h-4 w-4" />
                    LinkedIn
                  </a>
                  <a
                    href={OWNER_PROFILE.resumePdfUrl}
                    download={OWNER_PROFILE.resumeFileName}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/15 py-2.5 text-xs font-semibold text-emerald-300 transition hover:border-emerald-400 hover:bg-emerald-500/25"
                  >
                    <Download className="h-4 w-4" />
                    Download Résumé (PDF)
                  </a>
                </div>
              </div>
            </div>

            <div className="min-w-0 lg:col-span-7">
              <form onSubmit={handleContactSubmit} className="glass-panel rounded-2xl p-6 sm:p-7">
                <div className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-400">
                  Direct Inquiry Composer (Client-Side Mail Dispatch)
                </div>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="mb-1.5 block text-xs font-medium text-slate-300">
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="Recruiter / Client Name"
                      className="w-full rounded-xl border border-slate-700 bg-[#070b11] px-3.5 py-2.5 text-sm text-white outline-none focus:border-emerald-400"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="mb-1.5 block text-xs font-medium text-slate-300">
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="w-full rounded-xl border border-slate-700 bg-[#070b11] px-3.5 py-2.5 text-sm text-white outline-none focus:border-emerald-400"
                    />
                  </div>
                </div>
                <div className="mt-4">
                  <label htmlFor="contact-message" className="mb-1.5 block text-xs font-medium text-slate-300">
                    Project Scope or Opportunity
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={senderMessage}
                    onChange={(e) => setSenderMessage(e.target.value)}
                    placeholder="Share role details, security project requirements, or client website goals..."
                    className="w-full rounded-xl border border-slate-700 bg-[#070b11] px-3.5 py-2.5 text-sm text-white outline-none focus:border-emerald-400"
                  />
                </div>

                {contactNotice && (
                  <p className="mt-3 font-mono text-xs text-emerald-300">{contactNotice}</p>
                )}

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-[11px] text-slate-500">
                    Zero third-party tracking; opens your local email client cleanly.
                  </span>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-2.5 text-xs font-semibold text-slate-950 transition hover:bg-emerald-400"
                  >
                    <Send className="h-3.5 w-3.5" />
                    Prepare Email
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-800/80 bg-[#040608] py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-xs text-slate-500 sm:flex-row sm:px-6 lg:px-8">
          <div className="font-mono">
            {OWNER_PROFILE.osName} · {OWNER_PROFILE.name} · {OWNER_PROFILE.slogan}
          </div>
          <div>
            6 Technical Systems · 2 Client Websites · 3 Completed Internships · 2 R&amp;D Lab Initiatives
          </div>
        </div>
      </footer>
    </>
  );
}
