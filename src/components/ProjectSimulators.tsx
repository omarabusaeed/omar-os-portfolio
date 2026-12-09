import { useEffect, useMemo, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Cpu,
  Eye,
  HeartPulse,
  KeyRound,
  Lock,
  MapPin,
  Mic,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  Volume2,
  Zap,
} from 'lucide-react';
import {
  CHENNAI_AREAS,
  SAFE_PLACE_CATEGORIES,
  SAFE_PLACES_DATASET,
} from '../data/safePlacesChennai';
import type { ProjectEntry } from '../data/projectsData';

/* -------------------------------------------------------------------------- */
/* 1. NEXUS PRO — Simulated Telemetry & Hardware Digital Twin                 */
/* -------------------------------------------------------------------------- */
export function NexusTelemetrySimulator({ compact = false }: { compact?: boolean }) {
  const [rogueActive, setRogueActive] = useState(false);
  const [boostMsg, setBoostMsg] = useState<string | null>(null);
  const [cores, setCores] = useState<number[]>([24, 31, 18, 28, 22, 35, 19, 26]);
  const [history, setHistory] = useState<number[]>([22, 24, 25, 23, 27, 26, 24, 28, 25, 27, 24, 26]);

  useEffect(() => {
    const id = window.setInterval(() => {
      setCores((prev) =>
        prev.map((val, idx) => {
          const base = rogueActive && idx < 4 ? 76 + ((idx * 7) % 18) : 16 + ((idx * 5) % 24);
          const jitter = Math.round((Math.random() - 0.5) * 10);
          return Math.max(6, Math.min(98, Math.round(val * 0.35 + (base + jitter) * 0.65)));
        })
      );
    }, 1100);
    return () => window.clearInterval(id);
  }, [rogueActive]);

  const avgCpu = Math.round(cores.reduce((a, b) => a + b, 0) / cores.length);
  const ramPct = rogueActive ? 74 : 44;
  const healthScore = Math.max(10, Math.round(100 - avgCpu * 0.6 - ramPct * 0.4));
  const zScore = rogueActive ? 3.42 : 0.84;

  useEffect(() => {
    setHistory((prev) => [...prev.slice(-15), avgCpu]);
  }, [avgCpu]);

  const handleInjectSpike = () => {
    setBoostMsg(null);
    setRogueActive(true);
  };

  const handleWhitelistBoost = () => {
    setRogueActive(false);
    setBoostMsg('Terminated non-essential hog TiWorker.exe (PID 6412). Protected whitelist (csrss.exe, lsass.exe, wininit.exe, services.exe) intact.');
  };

  return (
    <div className="rounded-xl border border-emerald-500/25 bg-[#060a0f] p-4 font-mono text-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <Activity className="h-4 w-4 text-emerald-400" />
          <span className="font-semibold text-white">NEXUS PRO // Telemetry Preview</span>
        </div>
        <span className="rounded border border-amber-500/35 bg-amber-500/10 px-2 py-0.5 text-[10px] text-amber-300">
          SIMULATED DEMONSTRATION TELEMETRY
        </span>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        <div className="rounded-lg border border-slate-800 bg-[#0a1017] p-2.5">
          <div className="text-[10px] text-slate-500">CPU_AGGREGATE</div>
          <div className={`mt-1 text-lg font-bold ${rogueActive ? 'text-rose-400' : 'text-emerald-400'}`}>
            {avgCpu}%
          </div>
        </div>
        <div className="rounded-lg border border-slate-800 bg-[#0a1017] p-2.5">
          <div className="text-[10px] text-slate-500">HEALTH_SCORE</div>
          <div className={`mt-1 text-lg font-bold ${healthScore < 55 ? 'text-amber-400' : 'text-emerald-400'}`}>
            {healthScore}/100
          </div>
        </div>
        <div className="rounded-lg border border-slate-800 bg-[#0a1017] p-2.5">
          <div className="text-[10px] text-slate-500">Z-SCORE (σ)</div>
          <div className={`mt-1 text-lg font-bold ${zScore > 2.6 ? 'text-rose-400' : 'text-cyan-300'}`}>
            {zScore.toFixed(2)} {zScore > 2.6 ? 'SPIKE' : 'OK'}
          </div>
        </div>
        <div className="rounded-lg border border-slate-800 bg-[#0a1017] p-2.5">
          <div className="text-[10px] text-slate-500">API_LATENCY</div>
          <div className="mt-1 text-lg font-bold text-white">&lt; 1ms</div>
        </div>
      </div>

      {/* Sparkline + Hardware Digital Twin Cores */}
      <div className={`mt-3 grid gap-3 ${compact ? 'grid-cols-1' : 'md:grid-cols-2'}`}>
        <div className="rounded-lg border border-slate-800 bg-[#0a1017] p-3">
          <div className="mb-2 flex items-center justify-between text-[10px] text-slate-400">
            <span>DEQUE(MAXLEN=300) ROLLING LOAD</span>
            <span>LOAD: &lt;0.1s vs ~6s Dash</span>
          </div>
          <svg viewBox="0 0 240 54" className="h-14 w-full overflow-visible" role="img" aria-label="Simulated CPU sparkline">
            <polyline
              fill="none"
              stroke={rogueActive ? '#fb7185' : '#10b981'}
              strokeWidth="2"
              points={history
                .map((v, i) => `${(i / Math.max(history.length - 1, 1)) * 240},${50 - (v / 100) * 44}`)
                .join(' ')}
            />
          </svg>
        </div>

        <div className="rounded-lg border border-slate-800 bg-[#0a1017] p-3">
          <div className="mb-2 flex items-center justify-between text-[10px] text-slate-400">
            <span>HARDWARE DIGITAL TWIN (8 CORES)</span>
            <span>L3 RING BUS</span>
          </div>
          <div className="grid grid-cols-4 gap-1.5">
            {cores.map((c, idx) => (
              <div key={idx} className="rounded border border-slate-800 bg-[#060a0f] p-1.5">
                <div className="flex justify-between text-[9px] text-slate-400">
                  <span>C{idx}</span>
                  <span className={c > 70 ? 'text-rose-400' : 'text-emerald-400'}>{c}%</span>
                </div>
                <div className="mt-1 h-1.5 w-full overflow-hidden rounded bg-slate-800">
                  <div
                    className={`h-full transition-all duration-500 ${
                      c > 70 ? 'bg-rose-500' : c > 45 ? 'bg-amber-400' : 'bg-emerald-400'
                    }`}
                    style={{ width: `${c}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive Controls */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-800 pt-3">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleInjectSpike}
            className="inline-flex items-center gap-1.5 rounded-lg border border-rose-500/40 bg-rose-500/10 px-2.5 py-1.5 text-[11px] text-rose-300 hover:bg-rose-500/20"
          >
            <AlertTriangle className="h-3.5 w-3.5" />
            Simulate Z &gt; 2.6 Spike
          </button>
          <button
            type="button"
            onClick={handleWhitelistBoost}
            className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/40 bg-emerald-500/15 px-2.5 py-1.5 text-[11px] text-emerald-300 hover:bg-emerald-500/25"
          >
            <Zap className="h-3.5 w-3.5" />
            Run Protected Whitelist Boost
          </button>
        </div>
        <span className="text-[10px] text-slate-500">
          BSOD Guard: csrss.exe · lsass.exe · wininit.exe protected
        </span>
      </div>

      {boostMsg && (
        <div className="mt-2.5 flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-2 text-[11px] text-emerald-300">
          <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
          <span>{boostMsg}</span>
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. HashSentinel — Safe Preset Cryptographic Workbench                      */
/* -------------------------------------------------------------------------- */
const HASH_PRESETS = [
  {
    id: 'osint',
    label: 'OmarAbuSaeed#2026!',
    tag: 'OSINT Vulnerable',
    entropyBits: 41,
    osintHit: 'Matched personal identifiers: "Omar", "Abu", "Saeed", "2026"',
    kAnonPrefix: '7D3A1',
    kAnonSuffixCount: '0 local matches (illustrative)',
    argonTime: 'Decades+ (m=64MB, t=2, p=1)',
    md5Time: 'Milliseconds (8x RTX 4090 ~360 GH/s + targeted dictionary)',
    verdict: 'HIGH RISK — Fails OSINT Dictionary Audit',
    scoreColor: 'text-rose-400',
    hashes: {
      md5: ['e9a41d8c2240b8a014d9f18a91a4201c', 'e9a41d8c2240b8a014d9f18a91a4201c', 'e9a41d8c2240b8a014d9f18a91a4201c'],
      argon2id: [
        '$argon2id$v=19$m=65536,t=2,p=1$c2FsdF8x$9kLm...7qA',
        '$argon2id$v=19$m=65536,t=2,p=1$c2FsdF8y$3xRp...1vZ',
        '$argon2id$v=19$m=65536,t=2,p=1$c2FsdF8z$8wQn...4mK',
      ],
    },
  },
  {
    id: 'passphrase',
    label: 'correct-horse-battery-staple',
    tag: 'NIST SP 800-63B Aligned',
    entropyBits: 74,
    osintHit: 'No personal identifier / regional name hits detected',
    kAnonPrefix: '5BAA6 (prefix-only demo)',
    kAnonSuffixCount: 'Demo prefix range screened locally in-memory',
    argonTime: 'Centuries (memory-hard ASIC resistance)',
    md5Time: 'Vulnerable to precomputed tables if unsalted',
    verdict: 'STRONG — >=70 Bits Entropy Passphrase',
    scoreColor: 'text-emerald-400',
    hashes: {
      md5: ['8e296a067a37563370ded05f5a3bf3ec', '8e296a067a37563370ded05f5a3bf3ec', '8e296a067a37563370ded05f5a3bf3ec'],
      argon2id: [
        '$argon2id$v=19$m=65536,t=2,p=1$cmFuZDE=$4pYt...8nW',
        '$argon2id$v=19$m=65536,t=2,p=1$cmFuZDI=$1zBc...2jQ',
        '$argon2id$v=19$m=65536,t=2,p=1$cmFuZDM=$6hDf...9sP',
      ],
    },
  },
] as const;

export function HashSentinelSimulator() {
  const [presetIdx, setPresetIdx] = useState(0);
  const preset = HASH_PRESETS[presetIdx];

  return (
    <div className="rounded-xl border border-cyan-500/25 bg-[#060a0f] p-4 font-mono text-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <KeyRound className="h-4 w-4 text-cyan-400" />
          <span className="font-semibold text-white">HashSentinel // Cryptographic Workbench</span>
        </div>
        <span className="inline-flex items-center gap-1 rounded border border-emerald-500/35 bg-emerald-500/10 px-2 py-0.5 text-[10px] text-emerald-300">
          <Lock className="h-3 w-3" />
          PRESET-ONLY · NO VISITOR PASSWORDS COLLECTED
        </span>
      </div>

      {/* Preset switcher */}
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <span className="text-[11px] text-slate-400">Select Safe Sample:</span>
        {HASH_PRESETS.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setPresetIdx(idx)}
            className={`rounded-lg border px-2.5 py-1 text-[11px] transition ${
              presetIdx === idx
                ? 'border-cyan-400/60 bg-cyan-500/15 text-cyan-200'
                : 'border-slate-800 bg-slate-900 text-slate-400 hover:text-slate-200'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
        <div className="rounded-lg border border-slate-800 bg-[#0a1017] p-2.5">
          <div className="text-[10px] text-slate-500">ENTROPY H = L·log2(N)</div>
          <div className={`mt-1 text-base font-bold ${preset.scoreColor}`}>{preset.entropyBits} bits</div>
        </div>
        <div className="rounded-lg border border-slate-800 bg-[#0a1017] p-2.5">
          <div className="text-[10px] text-slate-500">K-ANONYMITY PREFIX</div>
          <div className="mt-1 text-sm font-bold text-cyan-300">{preset.kAnonPrefix}</div>
        </div>
        <div className="rounded-lg border border-slate-800 bg-[#0a1017] p-2.5">
          <div className="text-[10px] text-slate-500">ARGON2ID WORKSPACE</div>
          <div className="mt-1 text-[11px] font-semibold text-emerald-300">{preset.argonTime}</div>
        </div>
      </div>

      <div className="mt-3 rounded-lg border border-slate-800 bg-[#0a1017] p-3">
        <div className={`text-[11px] font-semibold ${preset.scoreColor}`}>{preset.verdict}</div>
        <div className="mt-1 text-[11px] text-slate-400">OSINT Check: {preset.osintHit}</div>
      </div>

      {/* Salt Proof Comparison */}
      <div className="mt-3 grid gap-2.5 md:grid-cols-2">
        <div className="rounded-lg border border-rose-500/25 bg-rose-950/10 p-3">
          <div className="mb-1.5 text-[10px] font-semibold text-rose-300">
            MD5 (Unsalted · Hashcat -m 0 · Identical Digests)
          </div>
          {preset.hashes.md5.map((h, i) => (
            <div key={i} className="truncate text-[10px] text-slate-400">
              #{i + 1}: {h}
            </div>
          ))}
        </div>
        <div className="rounded-lg border border-emerald-500/25 bg-emerald-950/10 p-3">
          <div className="mb-1.5 text-[10px] font-semibold text-emerald-300">
            Argon2id (128-bit Salt · Unique Per Hash · RFC 9106)
          </div>
          {preset.hashes.argon2id.map((h, i) => (
            <div key={i} className="truncate text-[10px] text-slate-300">
              #{i + 1}: {h}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2 border-t border-slate-800 pt-2.5 text-[10px] text-slate-400">
        <div>bcrypt (-m 3200 / cost 12)</div>
        <div>scrypt (N=16384 · --format=scrypt)</div>
        <div className="text-right text-cyan-300">SHA-256 PDF Attestation</div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Voice Assist — Android Accessibility Device Mockup                      */
/* -------------------------------------------------------------------------- */
export function VoiceAssistMockup() {
  const [captionMode, setCaptionMode] = useState<'stt' | 'tts'>('stt');

  return (
    <div className="rounded-xl border border-violet-500/25 bg-[#060a0f] p-4">
      <div className="grid items-center gap-5 md:grid-cols-12">
        {/* Android Phone Frame */}
        <div className="mx-auto w-full max-w-[260px] rounded-[28px] border-4 border-slate-700 bg-[#0b1017] p-3 shadow-xl md:col-span-5">
          <div className="mx-auto mb-2.5 h-1.5 w-14 rounded-full bg-slate-700" />
          <div className="flex items-center justify-between border-b border-slate-800 pb-2 text-[10px] font-mono text-violet-300">
            <span className="inline-flex items-center gap-1">
              <Smartphone className="h-3 w-3" /> Voice Assist
            </span>
            <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 text-emerald-300">ACCESSIBILITY</span>
          </div>

          <div className="mt-3 flex gap-1.5 text-[10px]">
            <button
              type="button"
              onClick={() => setCaptionMode('stt')}
              className={`flex-1 rounded-md py-1 font-medium ${
                captionMode === 'stt' ? 'bg-violet-500 text-white' : 'bg-slate-900 text-slate-400'
              }`}
            >
              Live Captions
            </button>
            <button
              type="button"
              onClick={() => setCaptionMode('tts')}
              className={`flex-1 rounded-md py-1 font-medium ${
                captionMode === 'tts' ? 'bg-violet-500 text-white' : 'bg-slate-900 text-slate-400'
              }`}
            >
              Voice Reply
            </button>
          </div>

          {captionMode === 'stt' ? (
            <div className="mt-3 space-y-2">
              <div className="rounded-lg border border-slate-800 bg-slate-900/90 p-2.5 text-[11px] text-slate-200">
                <div className="mb-1 flex items-center gap-1 text-[9px] font-mono text-emerald-400">
                  <Mic className="h-3 w-3" /> LOCAL MIC STREAM (ACTIVE)
                </div>
                “Hello, can you confirm my appointment time for tomorrow morning?”
              </div>
              <div className="rounded-lg border border-violet-500/30 bg-violet-500/10 p-2 text-[10px] text-violet-200">
                Proposed Concept: Sign-language visual cue overlay (NLP enhancement)
              </div>
            </div>
          ) : (
            <div className="mt-3 space-y-2">
              <div className="rounded-lg border border-slate-800 bg-slate-900/90 p-2.5 text-[11px] text-slate-200">
                <div className="mb-1 flex items-center gap-1 text-[9px] font-mono text-cyan-400">
                  <Volume2 className="h-3 w-3" /> TTS SYNTHESIS OUTPUT
                </div>
                “Yes, I use live captions. Please speak clearly near the device.”
              </div>
              <div className="flex gap-1.5 text-[10px]">
                <span className="rounded bg-slate-800 px-2 py-1 text-slate-300">Speak Now</span>
                <span className="rounded bg-slate-800 px-2 py-1 text-slate-300">Quick Repeat</span>
              </div>
            </div>
          )}
        </div>

        {/* Scope & Android Audio Restriction Clarity */}
        <div className="space-y-3 text-xs md:col-span-7">
          <div className="rounded-lg border border-emerald-500/25 bg-emerald-500/5 p-3">
            <div className="font-mono text-[11px] font-semibold text-emerald-300">
              IMPLEMENTED FEATURES (KOTLIN / JAVA)
            </div>
            <ul className="mt-1.5 space-y-1 text-slate-300">
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                Real-time local microphone Speech-to-Text captioning
              </li>
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                Text-to-Speech spoken response output &amp; accessible UI
              </li>
            </ul>
          </div>

          <div className="rounded-lg border border-violet-500/25 bg-violet-500/5 p-3">
            <div className="font-mono text-[11px] font-semibold text-violet-300">
              PROPOSED ENHANCEMENTS
            </div>
            <p className="mt-1 text-slate-300">
              Optional sign-language visualization driven by NLP keyword/phrase mapping.
            </p>
          </div>

          <div className="rounded-lg border border-amber-500/25 bg-amber-500/5 p-3 text-amber-200/90">
            <div className="font-mono text-[10px] font-semibold uppercase text-amber-300">
              Android Audio Capture Restriction Accuracy
            </div>
            <p className="mt-1 leading-relaxed">
              Modern Android OS security policies prohibit unprivileged third-party apps from capturing remote cellular call audio streams directly; Voice Assist operates using local microphone capture and accessibility-compliant audio APIs.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. Driver Drowsiness Detection — Illustrative Landmark Simulator           */
/* -------------------------------------------------------------------------- */
export function DrowsinessSimulator() {
  const [fatigued, setFatigued] = useState(false);
  const ear = fatigued ? 0.17 : 0.31;
  const perclos = fatigued ? 38 : 6;

  return (
    <div className="rounded-xl border border-amber-500/25 bg-[#060a0f] p-4 font-mono text-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <Eye className="h-4 w-4 text-amber-400" />
          <span className="font-semibold text-white">CV Driver Safety // Landmark &amp; EAR Simulation</span>
        </div>
        <span className="rounded border border-amber-500/35 bg-amber-500/10 px-2 py-0.5 text-[10px] text-amber-300">
          ILLUSTRATIVE SIMULATION ONLY
        </span>
      </div>

      <div className="mt-4 grid items-center gap-4 md:grid-cols-12">
        <div className="flex flex-col items-center justify-center rounded-lg border border-slate-800 bg-[#0a1017] p-4 md:col-span-6">
          <svg viewBox="0 0 220 120" className="h-28 w-full max-w-[220px]" role="img" aria-label="Simulated facial eye landmark overlay">
            <rect x="20" y="10" width="180" height="100" rx="14" fill="none" stroke="#1e293b" strokeDasharray="4 4" />
            {/* Left eye contour */}
            <ellipse
              cx="75"
              cy="55"
              rx="22"
              ry={fatigued ? 3 : 11}
              fill="none"
              stroke={fatigued ? '#fb7185' : '#10b981'}
              strokeWidth="2"
            />
            <circle cx="75" cy="55" r={fatigued ? 1.5 : 4} fill={fatigued ? '#fb7185' : '#34d399'} />
            {/* Right eye contour */}
            <ellipse
              cx="145"
              cy="55"
              rx="22"
              ry={fatigued ? 3 : 11}
              fill="none"
              stroke={fatigued ? '#fb7185' : '#10b981'}
              strokeWidth="2"
            />
            <circle cx="145" cy="55" r={fatigued ? 1.5 : 4} fill={fatigued ? '#fb7185' : '#34d399'} />
            <text x="110" y="96" textAnchor="middle" fill={fatigued ? '#fda4af' : '#6ee7b7'} fontSize="10">
              {fatigued ? 'ALERT: EYES CLOSED / FATIGUE' : 'NORMAL TRACKING · LANDMARKS LOCKED'}
            </text>
          </svg>
        </div>

        <div className="space-y-3 md:col-span-6">
          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-lg border border-slate-800 bg-[#0a1017] p-2.5">
              <div className="text-[10px] text-slate-500">EAR (EYE ASPECT RATIO)</div>
              <div className={`mt-1 text-lg font-bold ${fatigued ? 'text-rose-400' : 'text-emerald-400'}`}>
                {ear.toFixed(2)}
              </div>
            </div>
            <div className="rounded-lg border border-slate-800 bg-[#0a1017] p-2.5">
              <div className="text-[10px] text-slate-500">PERCLOS</div>
              <div className={`mt-1 text-lg font-bold ${fatigued ? 'text-rose-400' : 'text-emerald-400'}`}>
                {perclos}%
              </div>
            </div>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setFatigued(false)}
              className={`flex-1 rounded-lg border py-1.5 text-[11px] ${
                !fatigued
                  ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-300'
                  : 'border-slate-800 bg-slate-900 text-slate-400'
              }`}
            >
              Alert State
            </button>
            <button
              type="button"
              onClick={() => setFatigued(true)}
              className={`flex-1 rounded-lg border py-1.5 text-[11px] ${
                fatigued
                  ? 'border-rose-500/50 bg-rose-500/15 text-rose-300'
                  : 'border-slate-800 bg-slate-900 text-slate-400'
              }`}
            >
              Simulate Fatigue
            </button>
          </div>
          <p className="text-[10px] leading-relaxed text-slate-400">
            Concept &amp; CV pipeline from Drivers_Drowsiness_Detection_Presentation.pptx. Does not claim certified automotive compliance or unverified prevention rates.
          </p>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. Fitness Health Tracker — Interactive BMI & Weekly Trend Preview         */
/* -------------------------------------------------------------------------- */
export function FitnessTrackerSimulator() {
  const [heightCm, setHeightCm] = useState(174);
  const [weightKg, setWeightKg] = useState(72);
  const [goal, setGoal] = useState<'Cutting' | 'Maintenance' | 'Bulking'>('Maintenance');

  const bmi = useMemo(() => {
    const m = heightCm / 100;
    return m > 0 ? +(weightKg / (m * m)).toFixed(1) : 0;
  }, [heightCm, weightKg]);

  const weeklyTrend = [74.2, 73.6, 73.1, 72.7, 72.3, weightKg];

  return (
    <div className="rounded-xl border border-emerald-500/25 bg-[#060a0f] p-4 text-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2 font-mono">
          <HeartPulse className="h-4 w-4 text-emerald-400" />
          <span className="font-semibold text-white">Fitness Health Tracker // Dashboard Preview</span>
        </div>
        <span className="rounded border border-slate-700 bg-slate-900 px-2 py-0.5 font-mono text-[10px] text-slate-300">
          NON-MEDICAL WELLNESS TRACKER
        </span>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-12">
        <div className="space-y-3 md:col-span-6">
          <div className="grid grid-cols-2 gap-2.5">
            <label className="block rounded-lg border border-slate-800 bg-[#0a1017] p-2.5">
              <span className="font-mono text-[10px] text-slate-400">HEIGHT (CM)</span>
              <input
                type="number"
                min={120}
                max={230}
                value={heightCm}
                onChange={(e) => setHeightCm(Number(e.target.value) || 170)}
                className="mt-1 w-full bg-transparent font-mono text-base font-bold text-white outline-none"
              />
            </label>
            <label className="block rounded-lg border border-slate-800 bg-[#0a1017] p-2.5">
              <span className="font-mono text-[10px] text-slate-400">WEIGHT (KG)</span>
              <input
                type="number"
                min={35}
                max={180}
                value={weightKg}
                onChange={(e) => setWeightKg(Number(e.target.value) || 70)}
                className="mt-1 w-full bg-transparent font-mono text-base font-bold text-white outline-none"
              />
            </label>
          </div>

          <div className="flex gap-1.5 font-mono text-[11px]">
            {(['Cutting', 'Maintenance', 'Bulking'] as const).map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setGoal(g)}
                className={`flex-1 rounded-lg border py-1.5 ${
                  goal === g
                    ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-300'
                    : 'border-slate-800 bg-slate-900 text-slate-400'
                }`}
              >
                {g}
              </button>
            ))}
          </div>

          <div className="rounded-lg border border-slate-800 bg-[#0a1017] p-3 font-mono">
            <div className="flex items-baseline justify-between">
              <span className="text-[10px] text-slate-400">COMPUTED BMI</span>
              <span className="text-lg font-bold text-emerald-400">{bmi}</span>
            </div>
            <div className="mt-1 text-[11px] text-slate-400">
              Active Check-In Mode: <span className="text-slate-200">{goal}</span> (1x weekly tracking)
            </div>
          </div>
        </div>

        <div className="space-y-3 md:col-span-6">
          <div className="rounded-lg border border-slate-800 bg-[#0a1017] p-3">
            <div className="mb-2 flex items-center justify-between font-mono text-[10px] text-slate-400">
              <span>6-WEEK CHECK-IN TREND (KG)</span>
              <span>SAMPLE DATA</span>
            </div>
            <svg viewBox="0 0 220 65" className="h-16 w-full" role="img" aria-label="Sample weekly weight trend">
              <polyline
                fill="none"
                stroke="#10b981"
                strokeWidth="2.2"
                points={weeklyTrend
                  .map((w, i) => {
                    const x = (i / (weeklyTrend.length - 1)) * 200 + 10;
                    const y = 55 - Math.min(45, Math.max(5, (w - 60) * 1.6));
                    return `${x},${y}`;
                  })
                  .join(' ')}
              />
            </svg>
          </div>
          <div className="rounded-lg border border-slate-800 bg-[#0a1017] p-2.5 text-[11px] text-slate-400">
            Roadmap enhancements (advanced AI plans, wearable sync, encrypted cloud sync) are marked separately from core web tracking design.
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 6. Women's Safety Companion — Safe Place Finder Chennai                    */
/* -------------------------------------------------------------------------- */
export function SafePlaceChennaiDemo() {
  const [query, setQuery] = useState('Adyar');
  const [category, setCategory] = useState<string>('all');
  const [error, setError] = useState<string | null>(null);

  const results = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return [];
    if (!/^[a-zA-Z\s]+$/.test(trimmed)) return [];
    return SAFE_PLACES_DATASET.filter(
      (place) =>
        place.location.toLowerCase().includes(trimmed) &&
        (category === 'all' || place.category === category)
    );
  }, [query, category]);

  const handleQueryChange = (val: string) => {
    setQuery(val);
    const trimmed = val.trim();
    if (trimmed && !/^[a-zA-Z\s]+$/.test(trimmed)) {
      setError('Please enter a valid location name containing only letters and spaces.');
    } else {
      setError(null);
    }
  };

  return (
    <div className="rounded-xl border border-rose-500/25 bg-[#060a0f] p-4 text-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2 font-mono">
          <MapPin className="h-4 w-4 text-rose-400" />
          <span className="font-semibold text-white">Safe Place Finder — Chennai (40 Prototype Entries)</span>
        </div>
        <span className="rounded border border-amber-500/35 bg-amber-500/10 px-2 py-0.5 font-mono text-[10px] text-amber-300">
          PROTOTYPE DIRECTORY · PLACEHOLDER CONTACTS
        </span>
      </div>

      <div className="mt-3 flex items-start gap-2 rounded-lg border border-amber-500/25 bg-amber-500/5 p-2.5 text-[11px] text-amber-200/90">
        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
        <span>
          Source-faithful demo from attached <code className="text-amber-300">index.html</code>. Prototype contact numbers and map API configuration are placeholders; this tool does not guarantee physical safety or provide live emergency services.
        </span>
      </div>

      <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
        <div>
          <label htmlFor="chennai-area-input" className="mb-1 block font-mono text-[10px] text-slate-400">
            CHENNAI AREA (10 SUPPORTED)
          </label>
          <input
            id="chennai-area-input"
            list="chennai-areas-datalist"
            value={query}
            onChange={(e) => handleQueryChange(e.target.value)}
            placeholder="e.g. Adyar, T Nagar, Mylapore..."
            className="w-full rounded-lg border border-slate-700 bg-[#0a1017] px-3 py-2 text-xs text-white outline-none focus:border-emerald-400"
          />
          <datalist id="chennai-areas-datalist">
            {CHENNAI_AREAS.map((area) => (
              <option key={area} value={area} />
            ))}
          </datalist>
        </div>

        <div>
          <label htmlFor="chennai-cat-select" className="mb-1 block font-mono text-[10px] text-slate-400">
            CATEGORY FILTER
          </label>
          <select
            id="chennai-cat-select"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full rounded-lg border border-slate-700 bg-[#0a1017] px-3 py-2 text-xs text-white outline-none focus:border-emerald-400"
          >
            {SAFE_PLACE_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat === 'all' ? 'All Categories' : cat}
              </option>
            ))}
          </select>
        </div>
      </div>

      {error && <p className="mt-2 font-mono text-[11px] text-rose-400">{error}</p>}

      <div className="mt-3 max-h-52 space-y-2 overflow-y-auto pr-1">
        {!error && results.length === 0 ? (
          <div className="rounded-lg border border-slate-800 bg-[#0a1017] p-3 text-slate-400">
            Try one of: {CHENNAI_AREAS.join(', ')}.
          </div>
        ) : (
          results.map((place) => (
            <div
              key={`${place.location}-${place.name}`}
              className="rounded-lg border border-slate-800 bg-[#0a1017] p-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-1">
                <span className="font-semibold text-emerald-300">{place.name}</span>
                <span className="rounded bg-slate-800 px-2 py-0.5 font-mono text-[10px] text-slate-300">
                  {place.category} · {place.location}
                </span>
              </div>
              <p className="mt-1 text-slate-300">{place.description}</p>
              <div className="mt-1.5 flex flex-wrap gap-3 font-mono text-[10px] text-slate-400">
                <span>Hours: {place.hours}</span>
                <span>Placeholder Contact: {place.contact}</span>
                <span>
                  Coords: {place.coordinates.lat.toFixed(4)}, {place.coordinates.lng.toFixed(4)}
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 7. Client Website Dual-Viewport Preview (Genuine Screenshots)              */
/* -------------------------------------------------------------------------- */
export function ClientScreenshotPreview({ project }: { project: ProjectEntry }) {
  return (
    <div className="grid gap-4 lg:grid-cols-12">
      <div className="overflow-hidden rounded-xl border border-slate-700/80 bg-[#06090e] lg:col-span-8">
        <div className="flex items-center gap-1.5 border-b border-slate-800 bg-[#0c1118] px-3 py-2">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          <span className="ml-2 truncate font-mono text-[10px] text-slate-400">
            {project.liveUrl}
          </span>
        </div>
        {project.desktopScreenshot && (
          <img
            src={project.desktopScreenshot}
            alt={`${project.name} desktop live website screenshot`}
            className="h-auto w-full object-cover object-top"
            loading="lazy"
          />
        )}
      </div>

      <div className="mx-auto w-full max-w-[210px] overflow-hidden rounded-[26px] border-4 border-slate-700 bg-[#0c1118] shadow-xl lg:col-span-4">
        <div className="flex items-center justify-center border-b border-slate-800 py-1.5">
          <span className="h-1 w-10 rounded-full bg-slate-700" />
        </div>
        {project.mobileScreenshot && (
          <img
            src={project.mobileScreenshot}
            alt={`${project.name} mobile live website screenshot`}
            className="h-auto w-full object-cover object-top"
            loading="lazy"
          />
        )}
      </div>
    </div>
  );
}

/* Helper switcher used by CaseStudyModal */
export function ProjectInteractiveView({ project }: { project: ProjectEntry }) {
  switch (project.interactiveType) {
    case 'nexus-telemetry':
      return <NexusTelemetrySimulator />;
    case 'hash-sentinel':
      return <HashSentinelSimulator />;
    case 'voice-assist':
      return <VoiceAssistMockup />;
    case 'drowsiness-cv':
      return <DrowsinessSimulator />;
    case 'fitness-tracker':
      return <FitnessTrackerSimulator />;
    case 'safe-place-chennai':
      return <SafePlaceChennaiDemo />;
    case 'client-caredent':
    case 'client-mehendi':
      return <ClientScreenshotPreview project={project} />;
    default:
      return (
        <div className="flex items-center gap-2 rounded-xl border border-slate-800 p-4 text-xs text-slate-400">
          <Cpu className="h-4 w-4" />
          Interactive preview unavailable.
        </div>
      );
  }
}
