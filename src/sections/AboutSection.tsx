import { FolderGit2, GraduationCap, MapPin } from 'lucide-react';
import { profile } from '../data/profile';
import { BentoCard } from '../components/BentoCard';
import { SectionHeading } from '../components/SectionHeading';
import { Reveal } from '../components/Reveal';
import { EngineeringWorkflowViz } from '../graphics/EngineeringWorkflowViz';

export function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-heading" className="scroll-mt-24">
      <Reveal>
        <SectionHeading
          id="about-heading"
          eyebrow="About Me"
          title="Engineering Practical AI & Backend Systems"
        />
      </Reveal>

      <div className="grid gap-5 md:grid-cols-12">
        <Reveal className="md:col-span-7" delay={0.05}>
          <BentoCard accent="cyan" className="flex h-full flex-col justify-between gap-5">
            <div className="space-y-4">
              <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
                {profile.about.summary}
              </p>

              {/* Verified Informational Highlights */}
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="flex items-center gap-3 rounded-xl border border-slate-800/80 bg-[#080C14]/65 px-3.5 py-2.5">
                  <FolderGit2 className="h-4 w-4 shrink-0 text-[#22D3EE]" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold text-slate-100">
                      2 Featured Engineering Projects
                    </p>
                    <p className="text-[11px] text-slate-400">
                      Computer Vision, IoT &amp; Local AI
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-xl border border-slate-800/80 bg-[#080C14]/65 px-3.5 py-2.5">
                  <GraduationCap className="h-4 w-4 shrink-0 text-[#8B5CF6]" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold text-slate-100">
                      Expected MCA Graduation — 2027
                    </p>
                    <p className="text-[11px] text-slate-400">
                      Bharathiar University
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <EngineeringWorkflowViz />

            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-300">
              <span className="inline-flex items-center gap-1.5 rounded-md border border-slate-800 bg-[#080C14]/60 px-2.5 py-1">
                <MapPin className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
                {profile.location}
              </span>
            </div>
          </BentoCard>
        </Reveal>

        <Reveal className="md:col-span-5" delay={0.1}>
          <BentoCard accent="violet" className="h-full">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#22D3EE]">
              Engineering Focus
            </h3>
            <div className="mt-4 grid gap-3">
              {profile.about.highlights.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-slate-800/80 bg-[#080C14]/60 p-3.5"
                >
                  <h4 className="text-xs font-semibold text-slate-100">{item.title}</h4>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </BentoCard>
        </Reveal>
      </div>
    </section>
  );
}
