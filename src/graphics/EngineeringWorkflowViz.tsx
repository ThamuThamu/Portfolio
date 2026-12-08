import { ArrowRight, BrainCircuit, Code2, Compass, Database } from 'lucide-react';
import { useReducedMotion } from '../hooks/useReducedMotion';

const WORKFLOW_STEPS = [
  {
    label: 'Real-world Problem',
    sublabel: 'Surveillance & Parking',
    icon: Compass,
    accent: 'cyan' as const,
  },
  {
    label: 'Data & Sensors',
    sublabel: 'Cameras & HC-SR04',
    icon: Database,
    accent: 'violet' as const,
  },
  {
    label: 'AI Processing',
    sublabel: 'YOLO · OCR · Ollama',
    icon: BrainCircuit,
    accent: 'cyan' as const,
  },
  {
    label: 'Software Solution',
    sublabel: 'FastAPI · WebSockets',
    icon: Code2,
    accent: 'violet' as const,
  },
];

export function EngineeringWorkflowViz() {
  const prefersReduced = useReducedMotion();

  return (
    <div className="rounded-xl border border-slate-800/90 bg-[#080C14]/75 p-4">
      <div className="mb-3 flex items-center justify-between text-[11px]">
        <span className="font-semibold uppercase tracking-[0.14em] text-[#22D3EE]">
          Engineering Workflow
        </span>
        <span className="text-slate-400">End-to-End Pipeline</span>
      </div>

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] sm:items-center sm:gap-1.5">
        {WORKFLOW_STEPS.map((step, idx) => {
          const Icon = step.icon;
          const isCyan = step.accent === 'cyan';

          return (
            <div key={step.label} className="contents">
              <div
                className={`rounded-lg border bg-[#0C1322] p-2.5 ${
                  isCyan ? 'border-[#22D3EE]/30' : 'border-[#8B5CF6]/30'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Icon
                    className={`h-3.5 w-3.5 shrink-0 ${
                      isCyan ? 'text-[#22D3EE]' : 'text-[#8B5CF6]'
                    }`}
                    aria-hidden="true"
                  />
                  <span className="text-[11px] font-semibold leading-tight text-slate-100">
                    {step.label}
                  </span>
                </div>
                <p className="mt-1 text-[10px] text-slate-400">{step.sublabel}</p>
              </div>

              {idx < WORKFLOW_STEPS.length - 1 && (
                <div
                  aria-hidden="true"
                  className="flex items-center justify-center py-0.5 sm:py-0"
                >
                  <ArrowRight
                    className={`h-3.5 w-3.5 rotate-90 text-slate-500 sm:rotate-0 ${
                      !prefersReduced ? 'animate-pulse text-[#22D3EE]/80' : ''
                    }`}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
