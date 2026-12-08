import { Link } from 'react-router-dom';
import { ArrowRight, Github } from 'lucide-react';
import { featuredProjects } from '../data/projects';
import { BentoCard } from '../components/BentoCard';
import { SectionHeading } from '../components/SectionHeading';
import { ExternalLink } from '../components/ExternalLink';
import { Reveal } from '../components/Reveal';
import { SentinelVisionViz } from '../graphics/SentinelVisionViz';
import { ParkingSimViz } from '../graphics/ParkingSimViz';

export function ProjectsSection() {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="scroll-mt-24">
      <Reveal>
        <SectionHeading
          id="projects-heading"
          eyebrow="Featured Work"
          title="Selected Engineering Projects"
          description="Two end-to-end systems built with Python, FastAPI, computer vision pipelines, and local Ollama inference. Interactive previews below are conceptual simulations."
        />
      </Reveal>

      <div className="grid gap-8 lg:grid-cols-2">
        {featuredProjects.map((project, idx) => {
          const allTech = project.techStack.flatMap((g) => g.items).slice(0, 7);

          return (
            <Reveal key={project.slug} delay={idx * 0.08}>
              <BentoCard
                accent={idx === 0 ? 'cyan' : 'violet'}
                className="flex h-full flex-col justify-between gap-6 transition-transform duration-300 lg:hover:-translate-y-1"
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold tracking-[0.18em] text-[#22D3EE]">
                      {project.indexLabel}
                    </span>
                    <ExternalLink
                      href={project.repoUrl}
                      className="text-xs font-medium text-slate-400 transition-colors hover:text-[#22D3EE]"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>View Source Code</span>
                    </ExternalLink>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-slate-50 sm:text-2xl">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-400">{project.subtitle}</p>
                  </div>

                  {/* Interactive Conceptual Visualization */}
                  {project.visualizationKind === 'sentinel' ? (
                    <SentinelVisionViz />
                  ) : (
                    <ParkingSimViz />
                  )}

                  {/* Concise Problem Statement */}
                  <p className="text-sm leading-relaxed text-slate-300">
                    {project.problemStatement}
                  </p>

                  {/* Key Capabilities */}
                  <div>
                    <h4 className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      Key Capabilities
                    </h4>
                    <ul className="flex flex-wrap gap-1.5">
                      {project.highlights.slice(0, 6).map((item) => (
                        <li
                          key={item}
                          className="rounded-md border border-slate-700/70 bg-[#080C14]/70 px-2.5 py-1 text-xs text-slate-200"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technology Tags */}
                  <div>
                    <h4 className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      Technology Stack
                    </h4>
                    <ul className="flex flex-wrap gap-1.5">
                      {allTech.map((tech) => (
                        <li
                          key={tech}
                          className="rounded border border-slate-800 bg-[#0B111E] px-2 py-0.5 font-mono text-[11px] text-[#22D3EE]"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80 pt-4">
                  <Link
                    to={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#22D3EE] px-4 py-2 text-xs font-semibold text-[#080C14] transition-colors hover:bg-[#38BDF8] sm:text-sm"
                  >
                    <span>View Case Study</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>

                  <ExternalLink
                    href={project.repoUrl}
                    className="rounded-lg border border-slate-700/80 bg-[#080C14]/70 px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-[#22D3EE]/50 hover:text-[#22D3EE]"
                  >
                    <span>GitHub Repo</span>
                  </ExternalLink>
                </div>
              </BentoCard>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
