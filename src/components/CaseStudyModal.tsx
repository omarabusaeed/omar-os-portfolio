import { useEffect } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  FolderGit2,
  Layers,
  ShieldAlert,
  Wrench,
  X,
} from 'lucide-react';
import type { ProjectEntry } from '../data/projectsData';
import { ProjectInteractiveView } from './ProjectSimulators';

interface CaseStudyModalProps {
  project: ProjectEntry | null;
  onClose: () => void;
}

export function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-md sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      onClick={onClose}
    >
      <div
        className="modal-dialog-shell relative max-h-[90dvh] w-full max-w-5xl overflow-y-auto rounded-2xl border border-emerald-500/30 bg-[#080c12] shadow-2xl shadow-emerald-950/40"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Header */}
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-slate-800 bg-[#080c12]/95 px-5 py-4 backdrop-blur-md sm:px-7">
          <div>
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
              <span className="rounded bg-emerald-500/15 px-2 py-0.5 text-emerald-300 border border-emerald-500/30">
                {project.code}
              </span>
              <span className="rounded bg-slate-900 px-2 py-0.5 text-slate-300 border border-slate-800">
                {project.classification}
              </span>
              <span className="text-slate-400">{project.categoryLabel}</span>
            </div>
            <h2 id="case-study-title" className="mt-1.5 font-display text-xl font-bold text-white sm:text-2xl">
              {project.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="rounded-lg border border-slate-700 bg-slate-900 p-2 text-slate-300 transition hover:border-emerald-500/50 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="space-y-7 p-5 sm:p-7">
          {project.caseStudy.integrityNote && (
            <div className="flex items-start gap-2.5 rounded-xl border border-amber-500/30 bg-amber-500/5 p-3.5 text-xs text-amber-200">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
              <span>{project.caseStudy.integrityNote}</span>
            </div>
          )}

          {/* 7. Genuine Screenshots or Clearly Labelled Interactive Preview */}
          <section>
            <div className="mb-2.5 font-mono text-[11px] uppercase tracking-wider text-emerald-400">
              Interactive Preview / Live Visual Capture
            </div>
            <ProjectInteractiveView project={project} />
          </section>

          {/* 1. Overview */}
          <section className="rounded-xl border border-slate-800/80 bg-[#0b1017] p-5">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-400">
              01 · Project Overview
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              {project.caseStudy.overview}
            </p>
          </section>

          {/* 2 & 3. Problem Statement + Solution */}
          <div className="grid gap-5 md:grid-cols-2">
            <section className="rounded-xl border border-slate-800/80 bg-[#0b1017] p-5">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-rose-400">
                02 · Problem Statement / Client Objective
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {project.caseStudy.problemStatement}
              </p>
            </section>
            <section className="rounded-xl border border-slate-800/80 bg-[#0b1017] p-5">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-400">
                03 · Proposed / Implemented Solution
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {project.caseStudy.solution}
              </p>
            </section>
          </div>

          {/* 4. Key Features */}
          <section className="rounded-xl border border-slate-800/80 bg-[#0b1017] p-5">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-400">
              04 · Key Features
            </h3>
            <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {project.caseStudy.keyFeatures.map((feat, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* 5 & 6. Technical Architecture + Tech Stack */}
          <div className="grid gap-5 md:grid-cols-12">
            <section className="rounded-xl border border-slate-800/80 bg-[#0b1017] p-5 md:col-span-7">
              <h3 className="flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-cyan-400">
                <Layers className="h-3.5 w-3.5" />
                05 · Technical Architecture
              </h3>
              <ul className="mt-3 space-y-2 font-mono text-xs text-slate-300">
                {project.caseStudy.architecture.map((line, i) => (
                  <li key={i} className="rounded-lg border border-slate-800 bg-[#070b10] px-3 py-2">
                    {line}
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-xl border border-slate-800/80 bg-[#0b1017] p-5 md:col-span-5">
              <h3 className="flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-cyan-400">
                <Wrench className="h-3.5 w-3.5" />
                06 · Technology Stack
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1 font-mono text-xs text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </section>
          </div>

          {/* 8 & 9. Engineering Challenges + Outcomes */}
          <div className="grid gap-5 md:grid-cols-2">
            <section className="rounded-xl border border-slate-800/80 bg-[#0b1017] p-5">
              <h3 className="flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-amber-400">
                <AlertCircle className="h-3.5 w-3.5" />
                07 · Engineering Challenges
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-300">
                {project.caseStudy.challenges.map((ch, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                    <span>{ch}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-xl border border-slate-800/80 bg-[#0b1017] p-5">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-400">
                08 · Documented Results &amp; Outcomes
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-300">
                {project.caseStudy.outcomes.map((out, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <span>{out}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* 10. Live Website or GitHub Links */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-5">
            <div className="flex flex-wrap gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-2.5 text-xs font-semibold text-slate-950 transition hover:bg-emerald-400"
                >
                  Visit Live Website
                  <ExternalLink className="h-4 w-4" />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-5 py-2.5 text-xs font-semibold text-slate-100 transition hover:border-emerald-400/60 hover:text-emerald-300"
                >
                  <FolderGit2 className="h-4 w-4 text-emerald-400" />
                  View GitHub Profile
                </a>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-700 px-4 py-2 text-xs font-medium text-slate-300 hover:bg-slate-900 hover:text-white"
            >
              Close Case Study
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
