import { Link } from 'react-router-dom';
import { Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { profile } from '../data/profile';
import { ExternalLink } from './ExternalLink';

export function Footer() {
  const github = profile.socialLinks.find((s) => s.id === 'github');
  const linkedin = profile.socialLinks.find((s) => s.id === 'linkedin');

  return (
    <footer className="border-t border-slate-800/80 bg-[#080C14]">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div className="space-y-1.5">
          <p className="font-[family-name:var(--font-display)] text-sm font-semibold text-slate-100">
            {profile.name}
          </p>
          <p className="text-xs text-slate-400">{profile.headline}</p>
          <p className="inline-flex items-center gap-1.5 text-xs text-slate-500">
            <MapPin className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
            <span>{profile.location}</span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs text-slate-400">
          <Link to="/projects/sentinel-ai" className="transition-colors hover:text-[#22D3EE]">
            Sentinel AI
          </Link>
          <Link
            to="/projects/smart-ai-parking"
            className="transition-colors hover:text-[#22D3EE]"
          >
            Smart AI Parking
          </Link>
          {github && (
            <ExternalLink
              href={github.href}
              showIcon={false}
              className="transition-colors hover:text-[#22D3EE]"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>GitHub</span>
            </ExternalLink>
          )}
          {linkedin && (
            <ExternalLink
              href={linkedin.href}
              showIcon={false}
              className="transition-colors hover:text-[#22D3EE]"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
              <span>LinkedIn</span>
            </ExternalLink>
          )}
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-[#22D3EE]"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>Email</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
