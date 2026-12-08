import { useEffect, useRef, useState } from 'react';
import { AlertTriangle, Pause, Play, RotateCcw, Zap } from 'lucide-react';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface TrackedSubject {
  id: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
}

const INITIAL_SUBJECTS: TrackedSubject[] = [
  { id: 'P104', x: 74, y: 112, vx: 1.15, vy: 0.25 },
  { id: 'P109', x: 138, y: 66, vx: 0.72, vy: 0.48 },
];

// Restricted zone bounds in SVG coordinates (viewBox 0 0 420 220)
const ZONE = { x: 245, y: 34, w: 142, h: 118 };
const TRIPWIRE_X = 215;

export function SentinelVisionViz() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const [subjects, setSubjects] = useState<TrackedSubject[]>(INITIAL_SUBJECTS);
  const [userPaused, setUserPaused] = useState(prefersReduced);
  const [inViewport, setInViewport] = useState(true);
  const [tabVisible, setTabVisible] = useState(() =>
    typeof document === 'undefined' ? true : document.visibilityState === 'visible'
  );
  const [alertCount, setAlertCount] = useState(0);
  const [lastEvent, setLastEvent] = useState<string>('Monitoring active tracks');

  const isRunning = !userPaused && inViewport && tabVisible && !prefersReduced;

  useEffect(() => {
    const onVis = () => setTabVisible(document.visibilityState === 'visible');
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(([entry]) => setInViewport(entry.isIntersecting), {
      threshold: 0.1,
    });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!isRunning) return;

    const interval = window.setInterval(() => {
      setSubjects((prev) =>
        prev.map((subj) => {
          let nx = subj.x + subj.vx;
          let ny = subj.y + subj.vy;
          let nvx = subj.vx;
          let nvy = subj.vy;

          if (nx < 34 || nx > 382) nvx = -nvx;
          if (ny < 38 || ny > 176) nvy = -nvy;

          nx = Math.max(34, Math.min(382, nx));
          ny = Math.max(38, Math.min(176, ny));

          // Detect tripwire crossing
          if (
            (subj.x < TRIPWIRE_X && nx >= TRIPWIRE_X) ||
            (subj.x > TRIPWIRE_X && nx <= TRIPWIRE_X)
          ) {
            setAlertCount((c) => c + 1);
            setLastEvent(`Tripwire crossed by #${subj.id}`);
          }

          return { ...subj, x: nx, y: ny, vx: nvx, vy: nvy };
        })
      );
    }, 55);

    return () => window.clearInterval(interval);
  }, [isRunning]);

  const isInsideZone = (s: TrackedSubject) =>
    s.x >= ZONE.x && s.x <= ZONE.x + ZONE.w && s.y >= ZONE.y && s.y <= ZONE.y + ZONE.h;

  const intrudingIds = subjects.filter(isInsideZone).map((s) => s.id);
  const hasIntrusion = intrudingIds.length > 0;

  const handleTriggerIntrusion = () => {
    setSubjects([
      { id: 'P104', x: 308, y: 92, vx: -0.9, vy: 0.3 },
      { id: 'P109', x: 112, y: 120, vx: 0.85, vy: -0.35 },
    ]);
    setAlertCount((c) => c + 1);
    setLastEvent('Simulated zone intrusion: #P104 entered Restricted Zone');
  };

  const handleReset = () => {
    setSubjects(INITIAL_SUBJECTS);
    setAlertCount(0);
    setLastEvent('Simulation reset — monitoring active tracks');
  };

  return (
    <div
      ref={containerRef}
      className="rounded-xl border border-slate-800/90 bg-[#080C14]/90 p-3.5"
    >
      {/* Simulation header */}
      <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px]">
        <span className="inline-flex items-center gap-1.5 font-medium text-[#22D3EE]">
          <span
            aria-hidden="true"
            className={`h-2 w-2 rounded-full ${
              hasIntrusion ? 'bg-amber-400' : 'bg-[#22D3EE]'
            }`}
          />
          Conceptual Simulation (Demo Data)
        </span>
        <span className="font-mono text-slate-400">
          Tracks: {subjects.length} · Alerts: {alertCount}
        </span>
      </div>

      {/* SVG Surveillance Viewport */}
      <div className="relative overflow-hidden rounded-lg border border-slate-800 bg-[#05080F]">
        <svg
          viewBox="0 0 420 220"
          role="img"
          aria-label="Conceptual computer vision simulation showing YOLOv8n bounding boxes, ByteTrack IDs, a tripwire line, and a restricted zone"
          className="h-auto w-full"
        >
          {/* Subtle camera grid */}
          <defs>
            <pattern id="cv-grid" width="28" height="28" patternUnits="userSpaceOnUse">
              <path
                d="M 28 0 L 0 0 0 28"
                fill="none"
                stroke="rgba(148,163,184,0.06)"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="420" height="220" fill="url(#cv-grid)" />

          {/* Restricted Zone polygon */}
          <rect
            x={ZONE.x}
            y={ZONE.y}
            width={ZONE.w}
            height={ZONE.h}
            rx="4"
            fill={hasIntrusion ? 'rgba(245,158,11,0.14)' : 'rgba(139,92,246,0.10)'}
            stroke={hasIntrusion ? '#F59E0B' : '#8B5CF6'}
            strokeWidth="1.5"
            strokeDasharray="5 4"
          />
          <text
            x={ZONE.x + 8}
            y={ZONE.y + 16}
            fill={hasIntrusion ? '#FBBF24' : '#C4B5FD'}
            fontSize="10"
            fontFamily="monospace"
          >
            RESTRICTED ZONE
          </text>

          {/* Directional Tripwire */}
          <line
            x1={TRIPWIRE_X}
            y1="24"
            x2={TRIPWIRE_X}
            y2="196"
            stroke="#22D3EE"
            strokeWidth="1.5"
            strokeDasharray="4 3"
          />
          <text
            x={TRIPWIRE_X - 58}
            y="20"
            fill="#22D3EE"
            fontSize="9.5"
            fontFamily="monospace"
          >
            TRIPWIRE →
          </text>

          {/* Tracked Subjects (Abstract Silhouettes + Bounding Boxes) */}
          {subjects.map((subj) => {
            const intruding = isInsideZone(subj);
            const boxColor = intruding ? '#F59E0B' : '#22D3EE';
            return (
              <g key={subj.id}>
                {/* Abstract human silhouette */}
                <circle cx={subj.x} cy={subj.y - 12} r="6" fill="rgba(226,232,240,0.72)" />
                <rect
                  x={subj.x - 8}
                  y={subj.y - 4}
                  width="16"
                  height="22"
                  rx="5"
                  fill="rgba(226,232,240,0.5)"
                />
                {/* YOLOv8n + ByteTrack bounding box */}
                <rect
                  x={subj.x - 16}
                  y={subj.y - 24}
                  width="32"
                  height="48"
                  fill="none"
                  stroke={boxColor}
                  strokeWidth="1.5"
                />
                <rect
                  x={subj.x - 16}
                  y={subj.y - 37}
                  width="54"
                  height="13"
                  rx="2"
                  fill={boxColor}
                />
                <text
                  x={subj.x - 13}
                  y={subj.y - 27.5}
                  fill="#080C14"
                  fontSize="8.5"
                  fontWeight="700"
                  fontFamily="monospace"
                >
                  #{subj.id}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Event status bar */}
        <div
          aria-live="polite"
          className={`flex items-center justify-between border-t px-3 py-1.5 text-[11px] ${
            hasIntrusion
              ? 'border-amber-500/40 bg-amber-500/10 text-amber-300'
              : 'border-slate-800 bg-[#0A101D] text-slate-300'
          }`}
        >
          <span className="inline-flex items-center gap-1.5 truncate">
            {hasIntrusion && <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
            <span>
              {hasIntrusion
                ? `Intrusion detected: #${intrudingIds.join(', #')}`
                : lastEvent}
            </span>
          </span>
        </div>
      </div>

      {/* Accessible Controls */}
      <div className="mt-2.5 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setUserPaused((p) => !p)}
          className="inline-flex items-center gap-1.5 rounded-md border border-slate-700/80 bg-[#121C2C] px-2.5 py-1 text-[11px] font-medium text-slate-200 transition-colors hover:border-[#22D3EE]/50 hover:text-[#22D3EE]"
        >
          {userPaused || prefersReduced ? (
            <>
              <Play className="h-3 w-3" aria-hidden="true" />
              <span>Play</span>
            </>
          ) : (
            <>
              <Pause className="h-3 w-3" aria-hidden="true" />
              <span>Pause</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={handleTriggerIntrusion}
          className="inline-flex items-center gap-1.5 rounded-md border border-amber-500/40 bg-amber-500/10 px-2.5 py-1 text-[11px] font-medium text-amber-300 transition-colors hover:bg-amber-500/20"
        >
          <Zap className="h-3 w-3" aria-hidden="true" />
          <span>Trigger Intrusion</span>
        </button>

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 rounded-md border border-slate-700/80 bg-[#121C2C] px-2.5 py-1 text-[11px] font-medium text-slate-300 transition-colors hover:border-slate-500"
        >
          <RotateCcw className="h-3 w-3" aria-hidden="true" />
          <span>Reset</span>
        </button>
      </div>
    </div>
  );
}
