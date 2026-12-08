import { ArrowRight } from 'lucide-react';
import type { ProjectData } from '../data/projects';

interface ArchitectureDiagramProps {
  project: ProjectData;
}

interface DiagramNode {
  label: string;
  sublabel: string;
  accent: 'cyan' | 'violet';
}

const SENTINEL_FLOW: DiagramNode[][] = [
  [
    { label: 'Multi-Camera Ingestion', sublabel: 'Webcam / RTSP / IP / Video Loop', accent: 'cyan' },
    { label: 'Latest-Frame Pool', sublabel: '1-Element Buffer (Stale Drop)', accent: 'cyan' },
  ],
  [
    { label: 'YOLOv8n + ByteTrack', sublabel: 'Person Detection & Track IDs', accent: 'violet' },
    { label: 'InsightFace (buffalo_l)', sublabel: '512-d Multi-Angle Matching', accent: 'violet' },
  ],
  [
    { label: 'Spatial Rule Engine', sublabel: 'Restricted Zones · Tripwires · Loitering', accent: 'cyan' },
    { label: 'FastAPI + WebSockets', sublabel: 'MJPEG Stream · Alerts · Video Scanner', accent: 'cyan' },
  ],
  [
    { label: 'PostgreSQL 16 + Alembic', sublabel: 'Events, Embeddings & Snapshots', accent: 'violet' },
    { label: 'Ollama (Llama 3.2 CPU)', sublabel: 'Whitelisted Read-Only Pydantic Tools', accent: 'violet' },
  ],
];

const PARKING_FLOW: DiagramNode[][] = [
  [
    { label: 'ESP32 + HC-SR04 Sensors', sublabel: '5-Sample Median Filter & Debounce', accent: 'cyan' },
    { label: 'Entrance Camera + RapidOCR', sublabel: 'Multi-Frame Plate Normalization', accent: 'cyan' },
  ],
  [
    { label: 'FastAPI Deterministic Manager', sublabel: '15 cm / 30 cm Physical State Machine', accent: 'violet' },
    { label: 'SQLite Persistence', sublabel: 'Sessions, Plates & Hashed PINs', accent: 'violet' },
  ],
  [
    { label: 'Ollama (Llama 3.2) + Guard', sublabel: 'Arrival Guidance + Deterministic Fallback', accent: 'cyan' },
    { label: 'WebSockets (/ws/parking, /ws/mobile)', sublabel: 'Dashboard, TTS & Mobile Concierge', accent: 'cyan' },
  ],
];

export function ArchitectureDiagram({ project }: ArchitectureDiagramProps) {
  const rows =
    project.visualizationKind === 'sentinel' ? SENTINEL_FLOW : PARKING_FLOW;

  return (
    <figure className="bento-card rounded-2xl p-5 sm:p-6">
      <div className="mb-4 flex items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#22D3EE]">
          Data Flow &amp; System Boundary
        </span>
        <span className="text-[11px] text-slate-400">
          {project.visualizationKind === 'sentinel'
            ? 'Local Edge Compute Pipeline'
            : 'Deterministic State + Local AI Boundary'}
        </span>
      </div>

      <div
        role="img"
        aria-label={`System architecture diagram for ${project.title}`}
        className="space-y-4"
      >
        {rows.map((pair, rowIdx) => (
          <div key={rowIdx} className="space-y-3">
            <div className="grid gap-3 md:grid-cols-[1fr_auto_1fr] md:items-center">
              {pair.map((node, colIdx) => (
                <div key={node.label} className="contents">
                  <div
                    className={`rounded-xl border bg-[#080C14]/85 p-3.5 ${
                      node.accent === 'cyan'
                        ? 'border-[#22D3EE]/30'
                        : 'border-[#8B5CF6]/30'
                    }`}
                  >
                    <p className="text-xs font-semibold text-slate-100">
                      {node.label}
                    </p>
                    <p className="mt-1 text-[11px] text-slate-400">{node.sublabel}</p>
                  </div>
                  {colIdx === 0 && (
                    <div
                      aria-hidden="true"
                      className="flex justify-center text-slate-500"
                    >
                      <ArrowRight className="h-4 w-4 rotate-90 md:rotate-0" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <figcaption className="mt-4 text-xs text-slate-400">
        {project.visualizationKind === 'sentinel'
          ? 'Pipeline separates per-camera capture threads, GPU vision inference, spatial rule evaluation, PostgreSQL storage, and CPU-isolated Ollama tool calling.'
          : 'Architecture isolates deterministic sensor/FastAPI occupancy state from Ollama natural-language guidance generation.'}
      </figcaption>
    </figure>
  );
}
