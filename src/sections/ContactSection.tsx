import { Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { profile } from '../data/profile';
import { BentoCard } from '../components/BentoCard';
import { ExternalLink } from '../components/ExternalLink';
import { ResumeDownloadButton } from '../components/ResumeDownloadButton';
import { Reveal } from '../components/Reveal';

export function ContactSection() {
  const github = profile.socialLinks.find((s) => s.id === 'github');
  const linkedin = profile.socialLinks.find((s) => s.id === 'linkedin');

  return (
    <section id="contact" aria-labelledby="contact-heading" className="scroll-mt-24">
      <Reveal>
        <BentoCard
          accent="cyan"
          interactive={false}
          className="relative overflow-hidden p-8 sm:p-10"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#22D3EE]/10 blur-3xl"
          />

          <div className="relative z-10 flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#22D3EE]">
                Contact
              </p>
              <h2
                id="contact-heading"
                className="text-2xl font-bold text-slate-50 sm:text-3xl"
              >
                {profile.availabilityStatus}
              </h2>
              <p className="text-sm leading-relaxed text-slate-300">
                Targeting entry-level roles in Python Development, Backend Engineering,
                Machine Learning, Computer Vision, and AI Application Development.
              </p>
              <p className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                <MapPin className="h-3.5 w-3.5 text-[#8B5CF6]" aria-hidden="true" />
                <span>{profile.location}</span>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 rounded-lg bg-[#22D3EE] px-4 py-2.5 text-sm font-semibold text-[#080C14] transition-colors hover:bg-[#38BDF8]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{profile.email}</span>
              </a>

              {github && (
                <ExternalLink
                  href={github.href}
                  showIcon={false}
                  className="rounded-lg border border-slate-700/80 bg-[#080C14]/70 px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-[#22D3EE]/50 hover:text-[#22D3EE]"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>GitHub</span>
                </ExternalLink>
              )}

              {linkedin && (
                <ExternalLink
                  href={linkedin.href}
                  showIcon={false}
                  className="rounded-lg border border-slate-700/80 bg-[#080C14]/70 px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-[#8B5CF6]/50 hover:text-[#8B5CF6]"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                  <span>LinkedIn</span>
                </ExternalLink>
              )}

              <ResumeDownloadButton variant="outline" />
            </div>
          </div>
        </BentoCard>
      </Reveal>
    </section>
  );
}
