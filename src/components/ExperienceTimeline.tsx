import { useState } from 'react';
import { Activity, Building2, Calendar, CheckCircle2, ChevronDown, ChevronUp, Info, Laptop } from 'lucide-react';
import { EXPERIENCE_TIMELINE } from '../data/portfolioData';

export function ExperienceTimeline() {
  const [filter, setFilter] = useState<'ALL' | 'Cybersecurity' | 'Artificial Intelligence'>('ALL');
  const [expandedId, setExpandedId] = useState<string>('shadowfox-cyber');

  const visibleEntries = EXPERIENCE_TIMELINE.filter(
    (item) => filter === 'ALL' || item.domainTag === filter
  );

  return (
    <section id="experience" className="border-b border-slate-800/70 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-400">
              03B / SYSTEM EVENT LOGS · EXPERIENCE
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
              Professional Experience Timeline
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-400">
              Structured audit trail of <strong className="text-slate-200">3 completed internships across 2 organizations</strong> — spanning offensive security labs, cybersecurity fundamentals, and applied AI workflows.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(['ALL', 'Cybersecurity', 'Artificial Intelligence'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`rounded-lg border px-3 py-1.5 font-mono text-xs transition ${
                  filter === tab
                    ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-300'
                    : 'border-slate-800 bg-slate-900/60 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                {tab === 'ALL' ? 'ALL_EVENTS (3)' : tab.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* Summary Telemetry Banner */}
        <div className="mt-8 grid gap-3 rounded-xl border border-emerald-500/25 bg-emerald-950/15 p-4 font-mono text-xs sm:grid-cols-3">
          <div className="flex items-center gap-2.5 text-slate-200">
            <Activity className="h-4 w-4 text-emerald-400" />
            <span>3 Completed Internships (Separate Roles)</span>
          </div>
          <div className="flex items-center gap-2.5 text-slate-200">
            <Building2 className="h-4 w-4 text-emerald-400" />
            <span>2 Organizations: ShadowFox &amp; Innoknowvex Pvt. Ltd.</span>
          </div>
          <div className="flex items-center gap-2.5 text-slate-200">
            <CheckCircle2 className="h-4 w-4 text-emerald-400" />
            <span>Tracks: 2 Cybersecurity · 1 Artificial Intelligence</span>
          </div>
        </div>

        {/* Event Log Timeline */}
        <div className="relative mt-8 space-y-5 pl-6 before:absolute before:bottom-3 before:left-2.5 before:top-3 before:w-px before:bg-gradient-to-b before:from-emerald-500/60 before:via-slate-700 before:to-transparent">
          {visibleEntries.map((item) => {
            const isOpen = expandedId === item.id;
            const isCyber = item.domainTag === 'Cybersecurity';

            return (
              <article
                key={item.id}
                className="glass-panel relative rounded-2xl p-5 sm:p-6 transition hover:border-emerald-500/35"
              >
                <span
                  className={`absolute -left-[22px] top-7 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-[#05070a] ${
                    isCyber ? 'bg-emerald-400' : 'bg-cyan-400'
                  }`}
                />

                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                      <span className="rounded bg-slate-900 px-2 py-0.5 text-slate-400 border border-slate-800">
                        {item.logCode}
                      </span>
                      <span
                        className={`rounded px-2 py-0.5 font-semibold ${
                          isCyber
                            ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                            : 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/30'
                        }`}
                      >
                        {item.domainTag}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded bg-emerald-500/10 px-2 py-0.5 text-emerald-400 border border-emerald-500/25">
                        <CheckCircle2 className="h-3 w-3" />
                        {item.status}
                      </span>
                    </div>

                    <h3 className="mt-2.5 font-display text-xl font-bold text-white">
                      {item.organization} — <span className="text-emerald-400">{item.role}</span>
                    </h3>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400">
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/70 px-2.5 py-1">
                      <Calendar className="h-3.5 w-3.5 text-emerald-400" />
                      {item.duration}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/70 px-2.5 py-1">
                      <Laptop className="h-3.5 w-3.5 text-emerald-400" />
                      {item.mode}
                    </span>
                    <button
                      type="button"
                      onClick={() => setExpandedId(isOpen ? '' : item.id)}
                      aria-expanded={isOpen}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1 font-mono text-xs text-slate-200 hover:border-emerald-500/40 hover:text-emerald-300"
                    >
                      {isOpen ? 'Collapse' : 'Inspect Log'}
                      {isOpen ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                    </button>
                  </div>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-300">{item.summary}</p>

                {isOpen && (
                  <div className="mt-5 space-y-4 border-t border-slate-800/80 pt-4">
                    <div>
                      <div className="mb-2 font-mono text-[11px] uppercase tracking-wider text-slate-400">
                        Verified Responsibilities &amp; Deliverables
                      </div>
                      <ul className="space-y-2 text-sm text-slate-300">
                        {item.highlights.map((hl, i) => (
                          <li key={i} className="flex items-start gap-2.5">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                            <span>{hl}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="mr-1 font-mono text-[11px] text-slate-500">TOOLS_&_FOCUS:</span>
                      {item.tools.map((tool) => (
                        <span
                          key={tool}
                          className="rounded border border-slate-800 bg-slate-900/90 px-2 py-0.5 font-mono text-[11px] text-slate-300"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>

                    {item.verificationNote && (
                      <div className="flex items-start gap-2 rounded-lg border border-amber-500/25 bg-amber-500/5 p-3 text-xs text-amber-200/90">
                        <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                        <span>{item.verificationNote}</span>
                      </div>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
