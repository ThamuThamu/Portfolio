import { useState } from 'react';
import { Bot, CarFront, Cpu, Radio, RotateCcw } from 'lucide-react';

interface BayState {
  id: '01' | '02';
  occupied: boolean;
  plate: string | null;
  distanceCm: number;
}

const SYNTHETIC_PLATES = ['TN-38-AB-1234', 'KA-01-XY-9087', 'MH-12-DE-4561'];

const INITIAL_BAYS: BayState[] = [
  { id: '01', occupied: false, plate: null, distanceCm: 45.0 },
  { id: '02', occupied: true, plate: 'TN-38-AB-1234', distanceCm: 11.2 },
];

export function ParkingSimViz() {
  const [bays, setBays] = useState<BayState[]>(INITIAL_BAYS);
  const [plateIndex, setPlateIndex] = useState(1);
  const [entranceDistance, setEntranceDistance] = useState<number>(85.0);
  const [lastOcrPlate, setLastOcrPlate] = useState<string>('TN-38-AB-1234');
  const [conciergeMessage, setConciergeMessage] = useState<string>(
    'Bay 01 is available (45.0 cm clearance). Please proceed to Bay 01.'
  );

  const freeCount = bays.filter((b) => !b.occupied).length;
  const deterministicSummary =
    freeCount === 0
      ? 'STATE: FULL (0/2 free) — Bay 01 < 15 cm, Bay 02 < 15 cm'
      : `STATE: ${freeCount}/2 FREE — ${bays
          .map((b) => `Bay ${b.id}: ${b.occupied ? 'OCCUPIED' : 'FREE'}`)
          .join(' | ')}`;

  const handleSimulateArrival = () => {
    const nextPlate = SYNTHETIC_PLATES[plateIndex % SYNTHETIC_PLATES.length];
    setPlateIndex((i) => i + 1);
    setEntranceDistance(18.4);
    setLastOcrPlate(nextPlate);

    const openBay = bays.find((b) => !b.occupied);
    if (!openBay) {
      setConciergeMessage(
        `Plate ${nextPlate} scanned at gate. All bays are currently occupied (0 of 2 free).`
      );
      return;
    }

    setBays((prev) =>
      prev.map((b) =>
        b.id === openBay.id
          ? { ...b, occupied: true, plate: nextPlate, distanceCm: 10.6 }
          : b
      )
    );
    setConciergeMessage(
      `Welcome ${nextPlate}. Deterministic state confirmed Bay ${openBay.id} is free—please park in Bay ${openBay.id}.`
    );
  };

  const handleVacateBay = (bayId: '01' | '02') => {
    const target = bays.find((b) => b.id === bayId);
    if (!target || !target.occupied) return;

    setBays((prev) =>
      prev.map((b) =>
        b.id === bayId ? { ...b, occupied: false, plate: null, distanceCm: 45.0 } : b
      )
    );
    setEntranceDistance(85.0);
    setConciergeMessage(
      `Vehicle ${target.plate} exited Bay ${bayId}. Bay ${bayId} is now available.`
    );
  };

  const handleReset = () => {
    setBays(INITIAL_BAYS);
    setPlateIndex(1);
    setEntranceDistance(85.0);
    setLastOcrPlate('TN-38-AB-1234');
    setConciergeMessage(
      'Bay 01 is available (45.0 cm clearance). Please proceed to Bay 01.'
    );
  };

  return (
    <div className="rounded-xl border border-slate-800/90 bg-[#080C14]/90 p-3.5">
      {/* Header */}
      <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px]">
        <span className="inline-flex items-center gap-1.5 font-medium text-[#8B5CF6]">
          <Radio className="h-3.5 w-3.5" aria-hidden="true" />
          Conceptual Simulation (Synthetic Demo)
        </span>
        <span className="font-mono text-slate-300">
          Free: {freeCount}/2 Bays
        </span>
      </div>

      {/* Entrance + Bay Grid */}
      <div className="grid gap-2.5 sm:grid-cols-3">
        {/* Entrance Sensor + OCR */}
        <div className="rounded-lg border border-slate-800 bg-[#0A101D] p-2.5">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
            Entrance Gate
          </p>
          <p className="mt-1 font-mono text-xs text-[#22D3EE]">
            HC-SR04: {entranceDistance.toFixed(1)} cm
          </p>
          <p className="mt-2 text-[10px] text-slate-400">RapidOCR (Synthetic)</p>
          <p className="mt-0.5 rounded border border-slate-700/80 bg-[#121C2C] px-2 py-1 font-mono text-[11px] font-semibold text-slate-100">
            {lastOcrPlate}
          </p>
        </div>

        {/* Parking Bays */}
        {bays.map((bay) => (
          <div
            key={bay.id}
            className={`flex flex-col justify-between rounded-lg border p-2.5 transition-colors ${
              bay.occupied
                ? 'border-amber-500/40 bg-amber-500/5'
                : 'border-emerald-500/40 bg-emerald-500/5'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-semibold text-slate-100">
                BAY {bay.id}
              </span>
              <span
                className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${
                  bay.occupied
                    ? 'bg-amber-500/20 text-amber-300'
                    : 'bg-emerald-500/20 text-emerald-300'
                }`}
              >
                {bay.occupied ? 'OCCUPIED' : 'FREE'}
              </span>
            </div>

            <div className="my-2 flex items-center gap-2">
              <CarFront
                className={`h-5 w-5 ${
                  bay.occupied ? 'text-amber-300' : 'text-slate-600'
                }`}
                aria-hidden="true"
              />
              <span className="truncate font-mono text-[11px] text-slate-300">
                {bay.plate ?? 'Empty slot'}
              </span>
            </div>

            <div className="flex items-center justify-between text-[10px] text-slate-400">
              <span>{bay.distanceCm.toFixed(1)} cm</span>
              {bay.occupied && (
                <button
                  type="button"
                  onClick={() => handleVacateBay(bay.id)}
                  className="font-medium text-[#22D3EE] hover:underline"
                >
                  Vacate
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Explicit Deterministic vs LLM Boundary */}
      <div className="mt-2.5 space-y-1.5 rounded-lg border border-slate-800 bg-[#0A101D] p-2.5 text-[11px]">
        <div className="flex items-start gap-2 text-slate-300">
          <Cpu className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#22D3EE]" aria-hidden="true" />
          <span>
            <strong className="text-slate-100">Deterministic Logic:</strong>{' '}
            <code className="text-[#22D3EE]">{deterministicSummary}</code>
          </span>
        </div>
        <div className="flex items-start gap-2 text-slate-300">
          <Bot className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#8B5CF6]" aria-hidden="true" />
          <span aria-live="polite">
            <strong className="text-slate-100">Simulated AI Concierge:</strong>{' '}
            {conciergeMessage}
          </span>
        </div>
      </div>

      {/* Interactive Controls */}
      <div className="mt-2.5 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={handleSimulateArrival}
          className="inline-flex items-center gap-1.5 rounded-md border border-[#22D3EE]/40 bg-[#22D3EE]/10 px-2.5 py-1 text-[11px] font-medium text-[#22D3EE] transition-colors hover:bg-[#22D3EE]/20"
        >
          <CarFront className="h-3 w-3" aria-hidden="true" />
          <span>Simulate Arrival</span>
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
