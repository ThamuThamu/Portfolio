import { useState } from 'react';
import { skillCategories } from '../data/skills';
import { BentoCard } from '../components/BentoCard';
import { SectionHeading } from '../components/SectionHeading';
import { TechIcon } from '../components/TechIcon';
import { Reveal } from '../components/Reveal';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function SkillsSection() {
  const prefersReduced = useReducedMotion();
  const [spotlight, setSpotlight] = useState<{
    id: string;
    x: number;
    y: number;
  } | null>(null);

  return (
    <section id="skills" aria-labelledby="skills-heading" className="scroll-mt-24">
      <Reveal>
        <SectionHeading
          id="skills-heading"
          eyebrow="Technical Stack"
          title="Skills & Engineering Tools"
          description="Organized across backend engineering, computer vision, generative AI, relational databases, and testing workflows."
        />
      </Reveal>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-6 lg:grid-cols-12">
        {skillCategories.map((category, index) => {
          const isFeatured = Boolean(category.featured);
          const isActiveSpotlight = spotlight?.id === category.id;

          return (
            <Reveal
              key={category.id}
              delay={index * 0.04}
              className={category.spanClass}
            >
              <div
                onPointerMove={(event) => {
                  if (prefersReduced || event.pointerType !== 'mouse') return;
                  const rect = event.currentTarget.getBoundingClientRect();
                  setSpotlight({
                    id: category.id,
                    x: event.clientX - rect.left,
                    y: event.clientY - rect.top,
                  });
                }}
                onPointerLeave={() => setSpotlight(null)}
                className="relative h-full rounded-2xl"
              >
                <BentoCard
                  accent={category.accent}
                  className={`relative h-full overflow-hidden ${
                    isFeatured
                      ? category.accent === 'cyan'
                        ? 'border-[#22D3EE]/30'
                        : 'border-[#8B5CF6]/30'
                      : ''
                  }`}
                >
                  {/* Subtle top accent bar for primary engineering domains */}
                  {isFeatured && (
                    <div
                      aria-hidden="true"
                      className={`absolute inset-x-0 top-0 h-[2px] ${
                        category.accent === 'cyan'
                          ? 'bg-gradient-to-r from-[#22D3EE]/80 via-[#22D3EE]/30 to-transparent'
                          : 'bg-gradient-to-r from-[#8B5CF6]/80 via-[#8B5CF6]/30 to-transparent'
                      }`}
                    />
                  )}

                  {/* Subtle cursor-reactive border/surface glow */}
                  {isActiveSpotlight && spotlight && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-70 transition-opacity duration-200"
                      style={{
                        background: `radial-gradient(260px circle at ${spotlight.x}px ${spotlight.y}px, ${
                          category.accent === 'cyan'
                            ? 'rgba(34, 211, 238, 0.11)'
                            : 'rgba(139, 92, 246, 0.12)'
                        }, transparent 75%)`,
                      }}
                    />
                  )}

                  <div className="relative z-10 flex flex-col justify-between gap-4">
                    <div>
                      <h3 className="text-base font-semibold text-slate-50">
                        {category.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-300">
                        {category.subtitle}
                      </p>
                    </div>

                    <ul className="flex flex-wrap gap-2">
                      {category.items.map((item) => (
                        <li
                          key={item.name}
                          className="group inline-flex items-center gap-2 rounded-lg border border-slate-700/75 bg-[#080C14]/80 px-3 py-1.5 text-xs font-medium text-slate-100 transition-colors hover:border-slate-500/80"
                        >
                          <TechIcon
                            icon={item.icon}
                            className={`h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:scale-110 ${
                              category.accent === 'cyan'
                                ? 'text-[#22D3EE]'
                                : 'text-[#8B5CF6]'
                            }`}
                          />
                          <span>{item.name}</span>
                          {item.note && (
                            <span className="text-[11px] font-normal text-slate-300">
                              — {item.note}
                            </span>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                </BentoCard>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
