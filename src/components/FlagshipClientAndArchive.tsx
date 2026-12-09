import { useMemo, useState } from 'react';
import {
  Activity,
  ArrowUpRight,
  Cpu,
  Eye,
  ExternalLink,
  FolderGit2,
  Globe,
  HeartPulse,
  Layers,
  MapPin,
  Mic,
  Shield,
  Sparkles,
} from 'lucide-react';
import {
  FILTER_CATEGORIES,
  PROJECTS_ARCHIVE,
  type ProjectEntry,
  type ProjectFilterCategory,
} from '../data/projectsData';
import {
  HashSentinelSimulator,
  NexusTelemetrySimulator,
  VoiceAssistMockup,
} from './ProjectSimulators';

interface FlagshipClientAndArchiveProps {
  onSelectProject: (project: ProjectEntry) => void;
}

function ProjectIcon({ id }: { id: string }) {
  switch (id) {
    case 'nexus-pro':
      return <Activity className="h-4 w-4" />;
    case 'hashsentinel':
      return <Shield className="h-4 w-4" />;
    case 'voice-assist':
      return <Mic className="h-4 w-4" />;
    case 'driver-drowsiness':
      return <Eye className="h-4 w-4" />;
    case 'fitness-health-tracker':
      return <HeartPulse className="h-4 w-4" />;
    case 'safe-place-chennai':
      return <MapPin className="h-4 w-4" />;
    case 'caredent':
    case 'chennai-mehendi-art':
      return <Globe className="h-4 w-4" />;
    default:
      return <Cpu className="h-4 w-4" />;
  }
}

function classificationBadgeClasses(classification: ProjectEntry['classification']) {
  if (classification === 'Flagship Engineering Project') {
    return 'border-emerald-500/35 bg-emerald-500/10 text-emerald-300';
  }
  if (classification === 'Real-World Client Solution') {
    return 'border-cyan-500/35 bg-cyan-500/10 text-cyan-300';
  }
  return 'border-violet-500/35 bg-violet-500/10 text-violet-300';
}

function shortClassificationLabel(classification: ProjectEntry['classification']) {
  if (classification === 'Flagship Engineering Project') return 'FLAGSHIP';
  if (classification === 'Real-World Client Solution') return 'CLIENT SOLUTION';
  return 'ENGINEERING';
}

function ArchiveProjectCard({
  project,
  onSelect,
}: {
  project: ProjectEntry;
  onSelect: (p: ProjectEntry) => void;
}) {
  return (
    <article className="glass-panel glass-panel-hover group flex flex-col justify-between rounded-2xl p-5 sm:p-6">
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
            <ProjectIcon id={project.id} />
          </span>
          <span
            className={`rounded-md border px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider ${classificationBadgeClasses(
              project.classification
            )}`}
          >
            {shortClassificationLabel(project.classification)}
          </span>
        </div>

        {/* Subtle schematic accent bars echoing the reference visual card */}
        <div className="mt-4 space-y-1.5" aria-hidden="true">
          <div className="h-[2px] w-full rounded-full bg-gradient-to-r from-emerald-500/30 via-slate-700/60 to-transparent" />
          <div className="h-[2px] w-3/4 rounded-full bg-slate-800/80" />
        </div>

        <div className="mt-4 font-mono text-[11px] text-slate-500">{project.code}</div>
        <h3 className="mt-1 font-display text-xl font-bold text-white transition group-hover:text-emerald-300">
          {project.name}
        </h3>
        <div className="mt-0.5 text-xs font-medium text-emerald-400/90">
          {project.categoryLabel}
        </div>

        <p className="mt-3 text-sm leading-relaxed text-slate-300">{project.summary}</p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.techStack.slice(0, 5).map((tech) => (
            <span
              key={tech}
              className="rounded border border-slate-800 bg-[#080d14] px-2 py-0.5 font-mono text-[11px] text-slate-300"
            >
              {tech}
            </span>
          ))}
          {project.techStack.length > 5 && (
            <span className="rounded border border-slate-800 bg-[#080d14] px-2 py-0.5 font-mono text-[11px] text-slate-500">
              +{project.techStack.length - 5}
            </span>
          )}
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/80 pt-4">
        <button
          type="button"
          onClick={() => onSelect(project)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/35 bg-emerald-500/15 px-3 py-1.5 text-xs font-semibold text-emerald-300 transition hover:border-emerald-400 hover:bg-emerald-500/25"
        >
          View Case Study
          <ArrowUpRight className="h-3.5 w-3.5" />
        </button>

        <div className="flex flex-wrap items-center gap-3">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium text-cyan-300 hover:text-cyan-200"
            >
              Live Site
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium text-slate-400 hover:text-emerald-300"
            >
              <FolderGit2 className="h-3.5 w-3.5" />
              GitHub
            </a>
          )}
          {!project.liveUrl && !project.githubUrl && (
            <span className="font-mono text-[10px] text-slate-500">Interactive Preview Inside</span>
          )}
        </div>
      </div>
    </article>
  );
}

export function FlagshipClientAndArchive({ onSelectProject }: FlagshipClientAndArchiveProps) {
  const [activeFlagshipIdx, setActiveFlagshipIdx] = useState(0);
  const [activeFilter, setActiveFilter] = useState<ProjectFilterCategory>('All Projects');

  const flagshipProjects = useMemo(
    () => PROJECTS_ARCHIVE.filter((p) => p.classification === 'Flagship Engineering Project'),
    []
  );
  const appliedProjects = useMemo(
    () => PROJECTS_ARCHIVE.filter((p) => p.classification === 'Applied Engineering Project'),
    []
  );
  const clientProjects = useMemo(
    () => PROJECTS_ARCHIVE.filter((p) => p.classification === 'Real-World Client Solution'),
    []
  );

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All Projects') return PROJECTS_ARCHIVE;
    return PROJECTS_ARCHIVE.filter((p) => p.filterCategories.includes(activeFilter));
  }, [activeFilter]);

  const activeFlagship = flagshipProjects[activeFlagshipIdx];

  return (
    <>
      {/* Section 06 (Hierarchy #6): Three Flagship Engineering Projects */}
      <section id="flagship" className="border-b border-slate-800/70 bg-[#06090e] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-400">
                FLAGSHIP ENGINEERING // DEEP-DIVE WORKBENCHES
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
                Three Flagship Engineering Systems
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-400">
                Core résumé systems built with multithreaded telemetry, cryptographic auditing, and mobile accessibility APIs. Inspect the live client-side demonstrations below.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {flagshipProjects.map((proj, idx) => (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => setActiveFlagshipIdx(idx)}
                  className={`rounded-xl border px-3.5 py-2 font-mono text-xs font-medium transition ${
                    activeFlagshipIdx === idx
                      ? 'border-emerald-500/60 bg-emerald-500/15 text-emerald-300'
                      : 'border-slate-800 bg-slate-900/70 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                  }`}
                >
                  {proj.code}: {proj.name}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-12">
            <div className="glass-panel min-w-0 flex flex-col justify-between rounded-2xl p-6 lg:col-span-5">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-emerald-400">{activeFlagship.code}</span>
                  <span className="rounded border border-emerald-500/35 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-300">
                    FLAGSHIP ENGINEERING
                  </span>
                </div>
                <h3 className="mt-3 font-display text-2xl font-bold text-white">
                  {activeFlagship.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-emerald-400/90">
                  {activeFlagship.title}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-slate-300">
                  {activeFlagship.caseStudy.overview}
                </p>

                <ul className="mt-4 space-y-2 text-xs text-slate-300">
                  {activeFlagship.caseStudy.keyFeatures.slice(0, 4).map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {activeFlagship.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-slate-800 bg-[#080d14] px-2 py-0.5 font-mono text-[11px] text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3 border-t border-slate-800 pt-4">
                <button
                  type="button"
                  onClick={() => onSelectProject(activeFlagship)}
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2 text-xs font-semibold text-slate-950 transition hover:bg-emerald-400"
                >
                  Open Full Case Study
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                {activeFlagship.liveUrl && (
                  <a
                    href={activeFlagship.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-4 py-2 text-xs font-semibold text-cyan-300 transition hover:border-cyan-400/50 hover:text-cyan-200"
                  >
                    Visit Live App
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>

            <div className="min-w-0 lg:col-span-7">
              {activeFlagship.id === 'nexus-pro' && <NexusTelemetrySimulator />}
              {activeFlagship.id === 'hashsentinel' && <HashSentinelSimulator />}
              {activeFlagship.id === 'voice-assist' && <VoiceAssistMockup />}
            </div>
          </div>
        </div>
      </section>

      {/* Section 06 (Hierarchy #7): Featured Client Solutions */}
      <section id="clients" className="border-b border-slate-800/70 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-400">
            CLIENT SOLUTIONS / DEPLOYED WORK
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
            Transforming business requirements into digital experiences.
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Beyond technical research and personal engineering projects, I develop client-focused websites that combine business objectives, visual identity, usability and modern web engineering.
          </p>

          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            {clientProjects.map((client) => (
              <article
                key={client.id}
                className="glass-panel flex flex-col justify-between overflow-hidden rounded-2xl p-6 sm:p-7"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-md border border-cyan-500/40 bg-cyan-500/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-cyan-300">
                        Client Project
                      </span>
                      <span className="rounded-md border border-slate-700 bg-slate-900 px-2.5 py-0.5 text-[11px] text-slate-300">
                        {client.clientBusinessCategory}
                      </span>
                    </div>
                    <span className="font-mono text-xs text-slate-500">{client.code}</span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-bold text-white">
                    {client.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {client.summary}
                  </p>

                  {/* Genuine Desktop + Mobile Screenshots preserving real client visual identity */}
                  <div className="client-preview-stack mt-6 grid items-end gap-4 sm:grid-cols-12">
                    <div className="overflow-hidden rounded-xl border border-slate-700/80 bg-[#05080c] shadow-lg sm:col-span-8">
                      <div className="flex items-center gap-1.5 border-b border-slate-800 bg-[#0c1118] px-3 py-1.5">
                        <span className="h-2 w-2 rounded-full bg-rose-500/80" />
                        <span className="h-2 w-2 rounded-full bg-amber-400/80" />
                        <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
                        <span className="ml-1.5 truncate font-mono text-[10px] text-slate-400">
                          {client.liveUrl}
                        </span>
                      </div>
                      {client.desktopScreenshot && (
                        <img
                          src={client.desktopScreenshot}
                          alt={`${client.name} live desktop screenshot`}
                          className="aspect-[16/10] w-full object-cover object-top"
                          loading="lazy"
                        />
                      )}
                    </div>

                    <div className="mx-auto w-full max-w-[145px] overflow-hidden rounded-[20px] border-[3px] border-slate-700 bg-[#0c1118] shadow-xl sm:col-span-4">
                      <div className="flex justify-center border-b border-slate-800 py-1">
                        <span className="h-1 w-8 rounded-full bg-slate-700" />
                      </div>
                      {client.mobileScreenshot && (
                        <img
                          src={client.mobileScreenshot}
                          alt={`${client.name} live mobile screenshot`}
                          className="aspect-[9/16] w-full object-cover object-top"
                          loading="lazy"
                        />
                      )}
                    </div>
                  </div>

                  <div className="mt-5">
                    <div className="mb-1.5 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                      Verified Technology Stack
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {client.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded border border-slate-800 bg-[#080d14] px-2.5 py-0.5 font-mono text-[11px] text-slate-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-800/80 pt-4">
                  <button
                    type="button"
                    onClick={() => onSelectProject(client)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2 text-xs font-semibold text-slate-950 transition hover:bg-emerald-400"
                  >
                    View Case Study
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                  {client.liveUrl && (
                    <a
                      href={client.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900/80 px-4 py-2 text-xs font-semibold text-slate-100 transition hover:border-cyan-400/50 hover:text-cyan-300"
                    >
                      Visit Live Website
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 05 (Hierarchy #8): Complete Eight-Project Archive */}
      <section id="projects" className="border-b border-slate-800/70 bg-[#06090e] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-400">
              04 / PROJECT INTELLIGENCE
            </span>
            <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
              Engineering ideas into real-world solutions.
            </h2>
            <p className="max-w-3xl text-sm text-slate-300 sm:text-base">
              A collection of systems, applications and client solutions developed across cybersecurity, artificial intelligence, software engineering and web technologies.
            </p>
          </div>

          {/* 7 Functional Category Filters */}
          <div className="mt-7 flex flex-wrap gap-2" role="tablist" aria-label="Filter projects by category">
            {FILTER_CATEGORIES.map((category) => {
              const count =
                category === 'All Projects'
                  ? PROJECTS_ARCHIVE.length
                  : PROJECTS_ARCHIVE.filter((p) => p.filterCategories.includes(category)).length;
              const active = activeFilter === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(category)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-medium transition ${
                    active
                      ? 'border-emerald-400 bg-emerald-500 text-slate-950 font-semibold shadow-md shadow-emerald-500/20'
                      : 'border-slate-700/80 bg-[#0a1017] text-slate-300 hover:border-emerald-500/40 hover:text-emerald-300'
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.2 font-mono text-[10px] ${
                      active ? 'bg-slate-950/20 text-slate-950' : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {activeFilter === 'All Projects' ? (
            <div className="mt-10 space-y-12">
              {[
                {
                  heading: 'Flagship Engineering',
                  subtitle: 'High-depth core systems across kernel telemetry, cryptography, and mobile accessibility.',
                  items: flagshipProjects,
                },
                {
                  heading: 'Applied Engineering',
                  subtitle: 'Multidisciplinary solutions in computer vision, health analytics, and location-based web tools.',
                  items: appliedProjects,
                },
                {
                  heading: 'Client Solutions',
                  subtitle: 'Production websites built for real-world businesses in Chennai.',
                  items: clientProjects,
                },
              ].map((group) => (
                <div key={group.heading}>
                  <div className="mb-5 flex flex-col gap-1 border-l-2 border-emerald-500 pl-3 sm:flex-row sm:items-baseline sm:justify-between">
                    <h3 className="font-display text-lg font-bold text-white">
                      {group.heading} <span className="font-mono text-xs text-emerald-400">({group.items.length})</span>
                    </h3>
                    <span className="text-xs text-slate-400">{group.subtitle}</span>
                  </div>
                  <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                    {group.items.map((project) => (
                      <ArchiveProjectCard
                        key={project.id}
                        project={project}
                        onSelect={onSelectProject}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-8">
              <div className="mb-4 flex items-center gap-2 font-mono text-xs text-slate-400">
                <Layers className="h-4 w-4 text-emerald-400" />
                <span>
                  Showing {filteredProjects.length} project{filteredProjects.length === 1 ? '' : 's'} in{' '}
                  <strong className="text-emerald-300">{activeFilter}</strong>
                </span>
              </div>
              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {filteredProjects.map((project) => (
                  <ArchiveProjectCard
                    key={project.id}
                    project={project}
                    onSelect={onSelectProject}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
