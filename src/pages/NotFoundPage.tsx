import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import { BentoCard } from '../components/BentoCard';

export function NotFoundPage() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-2xl items-center justify-center px-4 py-16">
      <BentoCard interactive={false} className="w-full p-8 text-center sm:p-10">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-[#22D3EE]/30 bg-[#22D3EE]/10 text-[#22D3EE]">
          <Compass className="h-6 w-6" aria-hidden="true" />
        </div>
        <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#22D3EE]">
          404 — Route Not Found
        </p>
        <h1 className="mt-2 text-2xl font-bold text-slate-50 sm:text-3xl">
          This page does not exist
        </h1>
        <p className="mt-3 text-sm text-slate-400">
          The requested route could not be matched. Return to the main portfolio or jump
          directly to one of the featured case studies.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-lg bg-[#22D3EE] px-4 py-2.5 text-sm font-semibold text-[#080C14] transition-colors hover:bg-[#38BDF8]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <Link
            to="/projects/sentinel-ai"
            className="rounded-lg border border-slate-700/80 bg-[#080C14]/70 px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-[#22D3EE]/50 hover:text-[#22D3EE]"
          >
            Sentinel AI
          </Link>
          <Link
            to="/projects/smart-ai-parking"
            className="rounded-lg border border-slate-700/80 bg-[#080C14]/70 px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-[#8B5CF6]/50 hover:text-[#8B5CF6]"
          >
            Smart AI Parking
          </Link>
        </div>
      </BentoCard>
    </div>
  );
}
