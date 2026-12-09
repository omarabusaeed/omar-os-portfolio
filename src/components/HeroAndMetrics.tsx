import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Cpu,
  Download,
  ExternalLink,
  Globe,
  Lock,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { OWNER_PROFILE, PROFESSIONAL_METRICS, type ProfileMetric } from '../data/portfolioData';

interface HeroAndMetricsProps {
  onFocusTerminal: () => void;
  onRunTerminalCommand: (cmd: string) => void;
}

function AnimatedCounterCard({ metric, start }: { metric: ProfileMetric; start: boolean }) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!start) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplayValue(metric.value);
      return;
    }
    const duration = 650;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(eased * metric.value));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [start, metric.value]);

  return (
    <div className="glass-panel glass-panel-hover relative overflow-hidden rounded-xl p-4 sm:p-5">
      <div className="flex items-baseline gap-0.5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
        <span>{start ? displayValue : metric.value}</span>
        {metric.suffix && <span className="text-emerald-400">{metric.suffix}</span>}
      </div>
      <div className="mt-1.5 text-sm font-semibold text-slate-200">{metric.label}</div>
      <div className="mt-1 text-xs leading-relaxed text-slate-400">{metric.sublabel}</div>
      <div className="pointer-events-none absolute right-0 top-0 h-16 w-16 bg-gradient-to-bl from-emerald-500/10 to-transparent" />
    </div>
  );
}

export function HeroAndMetrics({ onFocusTerminal, onRunTerminalCommand }: HeroAndMetricsProps) {
  const statsRef = useRef<HTMLElement | null>(null);
  const [metricsVisible, setMetricsVisible] = useState(false);

  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setMetricsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.01 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <section id="top" className="relative overflow-hidden border-b border-slate-800/70 bg-cyber-grid">
        <div className="pointer-events-none absolute inset-0 bg-radial-emerald" />
        {/* Subtle floating hacker/telemetry background tags */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[8%] top-12 hidden font-mono text-[10px] text-emerald-400/35 lg:block animate-float-drift"
        >
          [SEC_TELEMETRY // TLSv1.3 · ARGON2ID · K-ANON]
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-10 left-[44%] hidden font-mono text-[10px] text-cyan-400/30 xl:block animate-float-drift-slow"
        >
          [NET_MESH // 0x4F2A -&gt; HEARTBEAT_OK]
        </div>
        <div className="hero-section-shell relative mx-auto max-w-7xl px-4 pb-14 pt-10 sm:px-6 sm:pb-20 sm:pt-16 lg:px-8 lg:pb-24 lg:pt-20">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Left column: Hero identity & narrative */}
            <div className="min-w-0 lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 font-mono text-xs text-emerald-300">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>{OWNER_PROFILE.osName} // {OWNER_PROFILE.slogan}</span>
              </div>

              <h1 className="mt-5 font-display text-[clamp(1.95rem,5vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-white">
                {OWNER_PROFILE.name}
              </h1>

              <p className="mt-3 font-mono text-sm font-medium tracking-wide text-emerald-400 sm:text-base">
                {OWNER_PROFILE.identity}
              </p>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                {OWNER_PROFILE.heroDescription}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-400"
                >
                  Explore 8-Project Archive
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#clients"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-emerald-500/50 hover:text-emerald-300"
                >
                  <Globe className="h-4 w-4 text-emerald-400" />
                  Client Work
                </a>
                <button
                  type="button"
                  onClick={onFocusTerminal}
                  className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-4 py-3 font-mono text-sm font-medium text-emerald-300 transition hover:border-emerald-400 hover:bg-emerald-500/20"
                >
                  <Terminal className="h-4 w-4" />
                  Launch OMAR_OS
                </button>
                <a
                  href={OWNER_PROFILE.resumePdfUrl}
                  download={OWNER_PROFILE.resumeFileName}
                  className="inline-flex items-center gap-2 rounded-xl border border-cyan-500/35 bg-cyan-500/10 px-4 py-3 text-sm font-semibold text-cyan-200 transition hover:border-cyan-400 hover:bg-cyan-500/20"
                >
                  <Download className="h-4 w-4 text-cyan-300" />
                  Download Résumé
                </a>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                  3 Completed Internships
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Cpu className="h-3.5 w-3.5 text-emerald-400" />
                  6 Technical + 2 Client Builds
                </span>
                <a
                  href={OWNER_PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-slate-300 hover:text-emerald-400"
                >
                  github.com/omarabusaeed
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>

            {/* Right column: OMAR_OS Security Kernel HUD with animated cyber radar */}
            <div className="relative min-w-0 lg:col-span-5">
              {/* Rotating Radar Ring Aura behind HUD */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-6 -z-10 flex items-center justify-center opacity-50"
              >
                <div className="relative h-72 w-72 rounded-full border border-emerald-500/15 sm:h-80 sm:w-80">
                  <div
                    className="animate-radar-spin absolute inset-0 rounded-full"
                    style={{
                      background:
                        'conic-gradient(from 0deg, rgba(16, 185, 129, 0.22) 0deg, rgba(16, 185, 129, 0) 75deg, rgba(16, 185, 129, 0) 360deg)',
                    }}
                  />
                  <div className="absolute inset-8 rounded-full border border-emerald-500/15" />
                  <div className="absolute inset-16 rounded-full border border-cyan-500/10" />
                </div>
              </div>

              <div className="glass-panel relative overflow-hidden rounded-2xl border border-emerald-500/25 p-5 shadow-2xl shadow-emerald-950/30">
                {/* Animated vertical scanner beam */}
                <div
                  aria-hidden="true"
                  className="animate-scan-beam pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-transparent via-emerald-400/10 to-transparent"
                />
                <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-emerald-500/10 to-transparent" />
                <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                    <span className="ml-2 font-mono text-xs text-slate-400">
                      omar_os://kernel_status
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-medium text-emerald-300">
                    <Lock className="h-3 w-3" />
                    VERIFIED
                  </span>
                </div>

                <div className="mt-4 space-y-3 font-mono text-xs">
                  <div className="rounded-lg border border-slate-800/80 bg-[#05080c] p-3">
                    <div className="text-[11px] text-slate-500">PRIMARY_OPERATOR</div>
                    <div className="mt-0.5 font-semibold text-emerald-300">
                      Omar Abu Saeed P M — Chennai, IN
                    </div>
                    <div className="mt-1 text-slate-400">
                      Focus: Secure Software · AI Workflows · Systems Telemetry
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    <div className="rounded-lg border border-slate-800/80 bg-[#05080c] p-3">
                      <div className="text-[10px] text-slate-500">ARCHIVE_INVENTORY</div>
                      <div className="mt-1 text-sm font-bold text-white">8 Completed</div>
                      <div className="text-[11px] text-emerald-400">6 Tech · 2 Client</div>
                    </div>
                    <div className="rounded-lg border border-slate-800/80 bg-[#05080c] p-3">
                      <div className="text-[10px] text-slate-500">R&amp;D_LAB_SEPARATE</div>
                      <div className="mt-1 text-sm font-bold text-white">2 Initiatives</div>
                      <div className="text-[11px] text-cyan-400">CYBERWAVE · CampusOS</div>
                    </div>
                  </div>

                  <div className="rounded-lg border border-slate-800/80 bg-[#05080c] p-3">
                    <div className="mb-2 flex items-center justify-between text-[10px] text-slate-500">
                      <span>QUICK_TERMINAL_COMMANDS</span>
                      <span>CLIENT-SIDE SAFE</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {['whoami', 'projects', 'clients', 'experience', 'stats'].map((cmd) => (
                        <button
                          key={cmd}
                          type="button"
                          onClick={() => onRunTerminalCommand(cmd)}
                          className="rounded border border-emerald-500/30 bg-emerald-500/10 px-2 py-1 text-[11px] text-emerald-300 transition hover:border-emerald-400 hover:bg-emerald-500/20"
                        >
                          $ {cmd}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 02: Professional Metrics */}
      <section ref={statsRef} aria-label="Professional metrics" className="border-b border-slate-800/70 bg-[#06090e] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-400">
                01 / VERIFIED METRICS
              </span>
              <h2 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
                Operational Footprint &amp; Engineering Output
              </h2>
            </div>
            <p className="max-w-md text-xs text-slate-400">
              Completed project metrics strictly count delivered technical and client builds (6 technical + 2 client). Active R&amp;D initiatives are tracked separately.
            </p>
          </div>

          <div className="metrics-grid grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 xl:grid-cols-7">
            {PROFESSIONAL_METRICS.map((metric) => (
              <AnimatedCounterCard key={metric.id} metric={metric} start={metricsVisible} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
