import { useState } from 'react';
import { Menu, Shield, Sparkles, Terminal, X, FileText } from 'lucide-react';
import { OWNER_PROFILE } from '../data/portfolioData';

interface NavbarProps {
  onFocusTerminal: () => void;
  onOpenResume: () => void;
  fxEnabled: boolean;
  onToggleFx: () => void;
}

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Flagship', href: '#flagship' },
  { label: 'Clients', href: '#clients' },
  { label: 'Archive', href: '#projects' },
  { label: 'Research', href: '#research' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ onFocusTerminal, onOpenResume, fxEnabled, onToggleFx }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#05070a]/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="group flex items-center gap-2.5 text-sm font-semibold tracking-wider text-slate-100"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-500/40 bg-emerald-500/10 text-emerald-400 transition group-hover:border-emerald-400 group-hover:bg-emerald-500/20">
            <Shield className="h-4 w-4" />
          </span>
          <span className="font-mono">
            {OWNER_PROFILE.osName}
            <span className="ml-2 hidden rounded bg-emerald-500/10 px-1.5 py-0.5 text-[10px] font-medium text-emerald-400 sm:inline">
              {OWNER_PROFILE.version}
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs font-medium tracking-wide text-slate-300 transition hover:text-emerald-400"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <button
            type="button"
            onClick={onToggleFx}
            title="Toggle background cybersecurity animations"
            className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 font-mono text-[11px] transition ${
              fxEnabled
                ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-300'
                : 'border-slate-700/80 bg-slate-900/70 text-slate-400 hover:text-slate-200'
            }`}
          >
            <Sparkles className="h-3 w-3" />
            {fxEnabled ? 'FX: ON' : 'FX: OFF'}
          </button>
          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/70 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-slate-500 hover:text-white"
          >
            <FileText className="h-3.5 w-3.5 text-emerald-400" />
            Résumé
          </button>
          <button
            type="button"
            onClick={onFocusTerminal}
            className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/40 bg-emerald-500/15 px-3 py-1.5 font-mono text-xs font-medium text-emerald-300 transition hover:border-emerald-400 hover:bg-emerald-500/25"
          >
            <Terminal className="h-3.5 w-3.5" />
            Terminal
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
          className="inline-flex items-center justify-center rounded-lg border border-slate-800 bg-slate-900/70 p-2 text-slate-300 hover:border-emerald-500/40 hover:text-emerald-400 lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-800/80 bg-[#070b10] px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-2 py-1.5 text-sm font-medium text-slate-300 hover:bg-slate-900 hover:text-emerald-400"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-2 flex flex-wrap gap-2 border-t border-slate-800 pt-3">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenResume();
                }}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-medium text-slate-200"
              >
                <FileText className="h-3.5 w-3.5 text-emerald-400" />
                Résumé
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onFocusTerminal();
                }}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-emerald-500/40 bg-emerald-500/15 px-3 py-2 font-mono text-xs font-medium text-emerald-300"
              >
                <Terminal className="h-3.5 w-3.5" />
                Terminal
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
