import { useState } from 'react';
import { BookOpen, CheckCircle2, Code2, Cpu, GraduationCap, Shield } from 'lucide-react';
import { CAPABILITY_GROUPS, OWNER_PROFILE } from '../data/portfolioData';

export function AboutAndCapabilities() {
  const [skillView, setSkillView] = useState<'all' | 'core' | 'applied'>('all');

  return (
    <>
      {/* Section 02: About & Engineering Philosophy */}
      <section id="about" className="border-b border-slate-800/70 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-7">
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-400">
                02 / PROFILE &amp; PHILOSOPHY
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Security-first engineering across systems, AI, and client delivery.
              </h2>

              <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                {OWNER_PROFILE.aboutParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>

            <div className="min-w-0 space-y-5 lg:col-span-5">
              {/* Engineering Focus Pillars */}
              <div className="glass-panel rounded-2xl p-6">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-400">
                  <Shield className="h-4 w-4" />
                  Core Engineering Approach
                </div>
                <ul className="mt-4 space-y-3 text-sm text-slate-300">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <span>
                      <strong className="text-white">Analytical &amp; Security-First:</strong> Threat-aware architecture, cryptographic rigor, and defensive guardrails built into every layer.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <span>
                      <strong className="text-white">Performance &amp; Systems Discipline:</strong> Eliminating runtime bottlenecks with multithreaded sampling, thread-safe buffers, and lean REST APIs.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <span>
                      <strong className="text-white">Commercial Delivery:</strong> Translating business requirements into live, responsive client websites with real usability.
                    </span>
                  </li>
                </ul>
              </div>

              {/* Secondary Education Record */}
              <div className="rounded-2xl border border-slate-800/80 bg-[#080c12] p-5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-wider text-slate-400">
                    <GraduationCap className="h-4 w-4 text-slate-400" />
                    Academic Background (Secondary)
                  </div>
                  <span className="rounded border border-slate-700 px-2 py-0.5 font-mono text-[10px] text-slate-400">
                    {OWNER_PROFILE.education.period}
                  </span>
                </div>
                <div className="mt-3 text-sm font-semibold text-slate-200">
                  {OWNER_PROFILE.education.degree}
                </div>
                <div className="mt-0.5 text-xs text-slate-400">
                  {OWNER_PROFILE.education.institution} ·{' '}
                  <span className="text-emerald-400">{OWNER_PROFILE.education.cgpa}</span>
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {OWNER_PROFILE.education.coursework.map((cw) => (
                    <span
                      key={cw}
                      className="rounded bg-slate-900 px-2 py-0.5 text-[11px] text-slate-400 border border-slate-800"
                    >
                      {cw}
                    </span>
                  ))}
                </div>
                <div className="mt-3 flex items-center gap-1.5 border-t border-slate-800/80 pt-2.5 text-[11px] text-slate-500">
                  <BookOpen className="h-3.5 w-3.5 shrink-0" />
                  <span>{OWNER_PROFILE.education.secondary}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 03: Technical Capabilities */}
      <section id="skills" className="border-b border-slate-800/70 bg-[#06090e] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-400">
                03 / TECHNICAL CAPABILITIES
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
                Core Proficiencies &amp; Applied Project Stack
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-400">
                Transparent distinction between independently practiced core tools and technologies applied within specific engineering and client builds.
              </p>
            </div>

            <div className="inline-flex rounded-xl border border-slate-800 bg-[#0a0f16] p-1 text-xs">
              {[
                { key: 'all', label: 'Combined View' },
                { key: 'core', label: 'Core Proficiencies' },
                { key: 'applied', label: 'Applied Stack' },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setSkillView(tab.key as 'all' | 'core' | 'applied')}
                  className={`rounded-lg px-3 py-1.5 font-medium transition ${
                    skillView === tab.key
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {CAPABILITY_GROUPS.map((group) => {
              const Icon =
                group.accent === 'emerald' ? Shield : group.accent === 'cyan' ? Code2 : Cpu;
              const badgeClass =
                group.accent === 'emerald'
                  ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                  : group.accent === 'cyan'
                  ? 'border-cyan-500/30 bg-cyan-500/10 text-cyan-300'
                  : 'border-violet-500/30 bg-violet-500/10 text-violet-300';

              return (
                <div key={group.domain} className="glass-panel rounded-2xl p-6">
                  <div className="flex items-center gap-3">
                    <span className={`flex h-10 w-10 items-center justify-center rounded-xl border ${badgeClass}`}>
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-bold text-white">{group.domain}</h3>
                      <p className="text-xs text-slate-400">{group.tagline}</p>
                    </div>
                  </div>

                  {(skillView === 'all' || skillView === 'core') && (
                    <div className="mt-5">
                      <div className="mb-2 flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-emerald-400">
                        <span>Core Proficiencies</span>
                        <span className="text-slate-500">Hands-On</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {group.coreProficiencies.map((item) => (
                          <span
                            key={item}
                            className="rounded-md border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-200"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {(skillView === 'all' || skillView === 'applied') && (
                    <div className="mt-5 border-t border-slate-800/80 pt-4">
                      <div className="mb-2 flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-slate-400">
                        <span>Applied Project Stack</span>
                        <span className="text-slate-500">Project-Scoped</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {group.appliedProjectStack.map((item) => (
                          <span
                            key={item}
                            className="rounded-md border border-slate-700/80 bg-slate-900/80 px-2.5 py-1 text-xs text-slate-300"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
