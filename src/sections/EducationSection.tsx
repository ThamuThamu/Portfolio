import { Award, BookOpen, GraduationCap } from 'lucide-react';
import { profile } from '../data/profile';
import { BentoCard } from '../components/BentoCard';
import { SectionHeading } from '../components/SectionHeading';
import { Reveal } from '../components/Reveal';

export function EducationSection() {
  return (
    <section id="education" aria-labelledby="education-heading" className="scroll-mt-24">
      <Reveal>
        <SectionHeading
          id="education-heading"
          eyebrow="Background"
          title="Education & Professional Development"
        />
      </Reveal>

      <div className="grid gap-6 md:grid-cols-2">
        <Reveal delay={0.05}>
          <BentoCard accent="cyan" className="h-full">
            <div className="flex items-center gap-2.5 text-sm font-semibold text-slate-100">
              <GraduationCap className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
              <span>Academic Timeline</span>
            </div>

            <ol className="relative mt-6 space-y-6 border-l border-slate-700/80 pl-5">
              {profile.education.map((edu) => (
                <li key={edu.degree} className="relative">
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-[#080C14] ${
                      edu.status === 'In Progress' ? 'bg-[#22D3EE]' : 'bg-slate-400'
                    }`}
                  />
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-sm font-semibold text-slate-100">{edu.degree}</h3>
                    <span className="rounded-full border border-slate-700/80 bg-[#080C14]/75 px-2 py-0.5 text-[11px] text-slate-300">
                      {edu.status}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-300">{edu.institution}</p>
                  <p className="mt-1 text-xs text-slate-400">
                    {edu.period} · {edu.scoreLabel}
                  </p>
                </li>
              ))}
            </ol>
          </BentoCard>
        </Reveal>

        <Reveal delay={0.1}>
          <BentoCard accent="violet" className="h-full">
            <div className="flex items-center gap-2.5 text-sm font-semibold text-slate-100">
              <BookOpen className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
              <span>Training &amp; Learning Programmes</span>
            </div>

            <ol className="relative mt-6 space-y-6 border-l border-slate-700/80 pl-5">
              {profile.training.map((item) => (
                <li key={item.title} className="relative">
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-[#080C14] ${
                      item.status === 'Completed' ? 'bg-[#8B5CF6]' : 'bg-[#22D3EE]'
                    }`}
                  />
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-sm font-semibold text-slate-100">{item.title}</h3>
                    <span className="inline-flex items-center gap-1 rounded-full border border-slate-700/80 bg-[#080C14]/75 px-2 py-0.5 text-[11px] text-slate-300">
                      <Award className="h-3 w-3 text-[#8B5CF6]" aria-hidden="true" />
                      {item.status}
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-medium text-slate-300">
                    {item.provider}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">
                    {item.note}
                  </p>
                </li>
              ))}
            </ol>
          </BentoCard>
        </Reveal>
      </div>
    </section>
  );
}
