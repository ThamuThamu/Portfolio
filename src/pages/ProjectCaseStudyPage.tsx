import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Cpu,
  Github,
  Layers,
  Mail,
  Maximize2,
  Wrench,
} from 'lucide-react';
import {
  featuredProjects,
  resolvePublicAsset,
  type ProjectScreenshot,
} from '../data/projects';
import { profile } from '../data/profile';
import { BentoCard } from '../components/BentoCard';
import { ExternalLink } from '../components/ExternalLink';
import { ResumeDownloadButton } from '../components/ResumeDownloadButton';
import { ScreenshotModal } from '../components/ScreenshotModal';
import { ArchitectureDiagram } from '../graphics/ArchitectureDiagram';
import { NotFoundPage } from './NotFoundPage';

export function ProjectCaseStudyPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = featuredProjects.find((item) => item.slug === slug);
  const [activeShot, setActiveShot] = useState<ProjectScreenshot | null>(null);

  if (!project) {
    return <NotFoundPage />;
  }

  return (
    <article className="mx-auto max-w-5xl space-y-14 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      {/* Breadcrumb & Header */}
      <header className="space-y-6">
        <Link
          to="/#projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 transition-colors hover:text-[#22D3EE]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Projects</span>
        </Link>

        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#22D3EE]">
            {project.indexLabel} · Engineering Case Study
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl lg:text-5xl">
            {project.title}
          </h1>
          <p className="text-base text-slate-300 sm:text-lg">{project.subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <ExternalLink
            href={project.repoUrl}
            className="rounded-lg bg-[#22D3EE] px-4 py-2.5 text-sm font-semibold text-[#080C14] transition-colors hover:bg-[#38BDF8]"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            <span>View Source Code on GitHub</span>
          </ExternalLink>
          <ResumeDownloadButton variant="outline" />
        </div>
      </header>

      {/* Project Overview */}
      <section aria-labelledby="overview-heading" className="grid gap-6 md:grid-cols-2">
        <BentoCard accent="cyan" interactive={false} className="md:col-span-2">
          <h2 id="overview-heading" className="text-lg font-bold text-slate-100">
            Project Overview
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
            {project.summary}
          </p>
        </BentoCard>

        <BentoCard accent="violet" interactive={false}>
          <h3 className="text-base font-bold text-slate-100">Problem Statement</h3>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
            {project.problemStatement}
          </p>
        </BentoCard>

        <BentoCard accent="cyan" interactive={false}>
          <h3 className="text-base font-bold text-slate-100">Implemented Solution</h3>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
            {project.proposedSolution}
          </p>
        </BentoCard>
      </section>

      {/* Key Capabilities */}
      <section aria-labelledby="features-heading" className="space-y-5">
        <h2 id="features-heading" className="text-2xl font-bold text-slate-50">
          Key Capabilities
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {project.keyFeatures.map((feature) => (
            <BentoCard key={feature.title} accent="cyan">
              <h3 className="text-sm font-semibold text-slate-100">{feature.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                {feature.detail}
              </p>
            </BentoCard>
          ))}
        </div>
      </section>

      {/* System Architecture */}
      <section aria-labelledby="architecture-heading" className="space-y-5">
        <div className="flex items-center gap-2.5">
          <Layers className="h-5 w-5 text-[#22D3EE]" aria-hidden="true" />
          <h2 id="architecture-heading" className="text-2xl font-bold text-slate-50">
            System Architecture
          </h2>
        </div>

        <ArchitectureDiagram project={project} />

        <div className="grid gap-4 md:grid-cols-2">
          {project.architectureLayers.map((layer, index) => (
            <BentoCard key={layer.name} accent={index % 2 === 0 ? 'cyan' : 'violet'}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-slate-100">
                  {index + 1}. {layer.name}
                </h3>
                <code className="rounded bg-[#080C14]/80 px-2 py-0.5 text-[11px] text-[#22D3EE]">
                  {layer.modulePath}
                </code>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                {layer.description}
              </p>
            </BentoCard>
          ))}
        </div>
      </section>

      {/* Engineering Implementation, Challenges & Limitations */}
      <section aria-labelledby="details-heading" className="grid gap-6 md:grid-cols-3">
        <BentoCard interactive={false}>
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-100">
            <CheckCircle2 className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
            <h2 id="details-heading">Engineering Implementation</h2>
          </div>
          <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-slate-300">
            {project.implementationDetails.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#22D3EE]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </BentoCard>

        <BentoCard interactive={false}>
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-100">
            <Wrench className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
            <h2>Engineering Challenges</h2>
          </div>
          <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-slate-300">
            {project.engineeringChallenges.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#8B5CF6]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </BentoCard>

        <BentoCard interactive={false}>
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-100">
            <AlertCircle className="h-4 w-4 text-amber-400" aria-hidden="true" />
            <h2>Current Limitations</h2>
          </div>
          <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-slate-300">
            {project.limitations.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-amber-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </BentoCard>
      </section>

      {/* Application Screenshots */}
      <section aria-labelledby="screenshots-heading" className="space-y-5">
        <div className="space-y-1">
          <h2 id="screenshots-heading" className="text-2xl font-bold text-slate-50">
            Application Screenshots
          </h2>
          <p className="text-xs text-slate-400">
            Actual screenshots captured from the local application (faces and license
            plate strings redacted for privacy). Select any screenshot to enlarge.
          </p>
        </div>

        <div className="grid gap-6">
          {project.screenshots.map((shot) => (
            <figure
              key={shot.relativePath}
              className="bento-card overflow-hidden rounded-2xl p-3 sm:p-4"
            >
              <div className="relative overflow-hidden rounded-xl border border-slate-800/80 bg-[#05080F]">
                <img
                  src={resolvePublicAsset(shot.relativePath)}
                  alt={shot.alt}
                  width={shot.width}
                  height={shot.height}
                  loading="lazy"
                  className="h-auto w-full object-contain"
                />
                <button
                  type="button"
                  onClick={() => setActiveShot(shot)}
                  aria-label={`Enlarge screenshot: ${shot.caption}`}
                  className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-lg border border-slate-700/90 bg-[#080C14]/90 px-2.5 py-1.5 text-xs font-medium text-slate-200 backdrop-blur-sm transition-colors hover:border-[#22D3EE]/60 hover:text-[#22D3EE]"
                >
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Enlarge</span>
                </button>
              </div>
              <figcaption className="mt-3 text-xs text-slate-300">
                {shot.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Technology Stack */}
      <section aria-labelledby="stack-heading" className="space-y-5">
        <div className="flex items-center gap-2.5">
          <Cpu className="h-5 w-5 text-[#8B5CF6]" aria-hidden="true" />
          <h2 id="stack-heading" className="text-2xl font-bold text-slate-50">
            Technology Stack
          </h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {project.techStack.map((group) => (
            <BentoCard key={group.category} interactive={false}>
              <h3 className="text-sm font-semibold text-slate-100">{group.category}</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {group.items.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-slate-700/70 bg-[#080C14]/70 px-2.5 py-1 text-xs text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </BentoCard>
          ))}
        </div>
      </section>

      {/* Case Study Footer CTA */}
      <section aria-label="Next steps">
        <BentoCard
          accent="cyan"
          interactive={false}
          className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="space-y-1">
            <p className="text-sm font-semibold text-slate-100">
              Interested in this architecture or my background?
            </p>
            <p className="text-xs text-slate-400">
              Explore the source repository, download my resume, or reach out directly.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/#projects"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-[#080C14]/70 px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-[#22D3EE]/50 hover:text-[#22D3EE]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Projects</span>
            </Link>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#22D3EE] px-3.5 py-2 text-xs font-semibold text-[#080C14] transition-colors hover:bg-[#38BDF8]"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Contact</span>
            </a>
            <ResumeDownloadButton variant="nav" />
          </div>
        </BentoCard>
      </section>

      <ScreenshotModal
        screenshot={activeShot}
        onClose={() => setActiveShot(null)}
      />
    </article>
  );
}

export default ProjectCaseStudyPage;
