import { useRef, useState } from 'react';
import { CyberBackground } from './components/CyberBackground';
import { Navbar } from './components/Navbar';
import { HeroAndMetrics } from './components/HeroAndMetrics';
import { AboutAndCapabilities } from './components/AboutAndCapabilities';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { FlagshipClientAndArchive } from './components/FlagshipClientAndArchive';
import { ResearchAchievementsTerminalContact } from './components/ResearchAchievementsTerminalContact';
import { CaseStudyModal } from './components/CaseStudyModal';
import { ResumeModal } from './components/ResumeModal';
import type { ProjectEntry } from './data/projectsData';

export function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectEntry | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [fxEnabled, setFxEnabled] = useState(true);
  const [queuedCommand, setQueuedCommand] = useState<{ cmd: string; seq: number } | null>(null);
  const terminalInputRef = useRef<HTMLInputElement | null>(null);

  const focusTerminal = () => {
    const section = document.getElementById('terminal');
    section?.scrollIntoView({ behavior: 'smooth' });
    window.setTimeout(() => {
      terminalInputRef.current?.focus();
    }, 350);
  };

  const runTerminalCommand = (cmd: string) => {
    setQueuedCommand((prev) => ({ cmd, seq: (prev?.seq ?? 0) + 1 }));
    focusTerminal();
  };

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#05070a] text-slate-100">
      <CyberBackground enabled={fxEnabled} />

      <div className="relative z-10">
        <Navbar
          onFocusTerminal={focusTerminal}
          onOpenResume={() => setResumeOpen(true)}
          fxEnabled={fxEnabled}
          onToggleFx={() => setFxEnabled((prev) => !prev)}
        />

        <main>
          <HeroAndMetrics
            onFocusTerminal={focusTerminal}
            onRunTerminalCommand={runTerminalCommand}
          />
          <AboutAndCapabilities />
          <ExperienceTimeline />
          <FlagshipClientAndArchive onSelectProject={setSelectedProject} />
          <ResearchAchievementsTerminalContact
            terminalInputRef={terminalInputRef}
            queuedCommand={queuedCommand}
            onOpenProject={setSelectedProject}
            onOpenResume={() => setResumeOpen(true)}
          />
        </main>
      </div>

      <CaseStudyModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}

export default App;
