import { useEffect, useState } from 'react';
import { Award, Briefcase, Download, ExternalLink, FileText, GraduationCap, X } from 'lucide-react';
import { CERTIFICATIONS, EXPERIENCE_TIMELINE, OWNER_PROFILE } from '../data/portfolioData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  const [viewMode, setViewMode] = useState<'summary' | 'pdf'>('summary');

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="Verified Resume Overview"
      onClick={onClose}
    >
      <div
        className="modal-dialog-shell max-h-[90dvh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-emerald-500/30 bg-[#080c12] p-5 shadow-2xl sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <div className="inline-flex items-center gap-1.5 font-mono text-xs text-emerald-400">
              <FileText className="h-3.5 w-3.5" />
              VERIFIED RÉSUMÉ &amp; PROFILE
            </div>
            <h2 className="mt-1 font-display text-2xl font-bold text-white">
              {OWNER_PROFILE.name}
            </h2>
            <p className="text-xs text-slate-400">
              {OWNER_PROFILE.identity} · {OWNER_PROFILE.location}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={OWNER_PROFILE.resumePdfUrl}
              download={OWNER_PROFILE.resumeFileName}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-3.5 py-2 text-xs font-semibold text-slate-950 transition hover:bg-emerald-400"
            >
              <Download className="h-3.5 w-3.5" />
              Download PDF
            </a>
            <a
              href={OWNER_PROFILE.resumePdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-medium text-slate-200 hover:border-cyan-400/50 hover:text-cyan-300"
            >
              Open in Tab
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close résumé summary"
              className="rounded-lg border border-slate-700 bg-slate-900 p-2 text-slate-300 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* View Toggle */}
        <div className="mt-4 inline-flex rounded-xl border border-slate-800 bg-[#0a0f16] p-1 text-xs">
          <button
            type="button"
            onClick={() => setViewMode('summary')}
            className={`rounded-lg px-3 py-1.5 font-medium transition ${
              viewMode === 'summary'
                ? 'border border-emerald-500/40 bg-emerald-500/15 text-emerald-300'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Structured Summary
          </button>
          <button
            type="button"
            onClick={() => setViewMode('pdf')}
            className={`rounded-lg px-3 py-1.5 font-medium transition ${
              viewMode === 'pdf'
                ? 'border border-emerald-500/40 bg-emerald-500/15 text-emerald-300'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Original PDF Preview
          </button>
        </div>

        {viewMode === 'pdf' ? (
          <div className="mt-4 overflow-hidden rounded-xl border border-slate-800 bg-[#05080c]">
            <iframe
              src={OWNER_PROFILE.resumePdfUrl}
              title="Omar Abu Saeed P M Resume PDF"
              className="h-[62vh] w-full"
            />
          </div>
        ) : (
          <div className="mt-5 space-y-5 text-sm">
            <div>
              <h3 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-400">
                <Briefcase className="h-3.5 w-3.5" />
                Completed Internships (3)
              </h3>
              <div className="mt-2.5 space-y-2.5">
                {EXPERIENCE_TIMELINE.map((exp) => (
                  <div key={exp.id} className="rounded-xl border border-slate-800 bg-[#0b1017] p-3.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-semibold text-white">
                        {exp.organization} — {exp.role}
                      </span>
                      <span className="font-mono text-xs text-emerald-400">
                        {exp.duration} · {exp.mode}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-300">{exp.summary}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-400">
                <GraduationCap className="h-3.5 w-3.5" />
                Education
              </h3>
              <div className="mt-2 rounded-xl border border-slate-800 bg-[#0b1017] p-3.5 text-xs text-slate-300">
                <div className="font-semibold text-white">{OWNER_PROFILE.education.degree}</div>
                <div className="mt-0.5">
                  {OWNER_PROFILE.education.institution} ({OWNER_PROFILE.education.period}) ·{' '}
                  {OWNER_PROFILE.education.cgpa}
                </div>
                <div className="mt-1 text-slate-400">{OWNER_PROFILE.education.secondary}</div>
              </div>
            </div>

            <div>
              <h3 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-400">
                <Award className="h-3.5 w-3.5" />
                Certifications ({CERTIFICATIONS.length})
              </h3>
              <div className="mt-2 flex flex-wrap gap-2">
                {CERTIFICATIONS.map((c) => (
                  <span
                    key={c.id}
                    className="rounded-lg border border-slate-800 bg-[#0b1017] px-3 py-1.5 text-xs text-slate-200"
                  >
                    {c.issuer}: {c.title}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-4 text-xs">
          <div className="flex flex-wrap gap-3">
            <a href={`mailto:${OWNER_PROFILE.email}`} className="text-emerald-300 hover:underline">
              {OWNER_PROFILE.email}
            </a>
            <a
              href={OWNER_PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-cyan-300 hover:underline"
            >
              LinkedIn <ExternalLink className="h-3 w-3" />
            </a>
            <a
              href={OWNER_PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-cyan-300 hover:underline"
            >
              GitHub <ExternalLink className="h-3 w-3" />
            </a>
          </div>
          <a
            href={OWNER_PROFILE.resumePdfUrl}
            download={OWNER_PROFILE.resumeFileName}
            className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/40 bg-emerald-500/15 px-3 py-1.5 font-mono text-xs font-medium text-emerald-300 hover:bg-emerald-500/25"
          >
            <Download className="h-3.5 w-3.5" />
            Save Omar_Abu_Saeed_Resume.pdf
          </a>
        </div>
      </div>
    </div>
  );
}
