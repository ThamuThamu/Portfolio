import { useEffect, useId, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Cpu, Menu, X } from 'lucide-react';
import { profile } from '../data/profile';
import { ResumeDownloadButton } from './ResumeDownloadButton';

const NAV_ITEMS = [
  { label: 'Home', hash: '#home' },
  { label: 'About', hash: '#about' },
  { label: 'Skills', hash: '#skills' },
  { label: 'Projects', hash: '#projects' },
  { label: 'Contact', hash: '#contact' },
] as const;

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const mobileMenuId = useId();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const handleNavClick = (hash: string) => {
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate(`/${hash}`);
      return;
    }

    const targetId = hash.replace('#', '');
    if (hash === '#home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
    if (location.hash !== hash) {
      navigate(`/${hash}`, { replace: true });
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-[#080C14]/85 backdrop-blur-md">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-[#22D3EE] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#080C14]"
      >
        Skip to main content
      </a>

      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8"
      >
        <Link
          to="/"
          className="inline-flex items-center gap-2.5 text-sm font-bold tracking-wider text-slate-50 transition-colors hover:text-[#22D3EE]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#22D3EE]/40 bg-[#121C2C] text-[#22D3EE]">
            <Cpu className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="font-[family-name:var(--font-display)]">
            {profile.shortBrand}
          </span>
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.hash}
              type="button"
              onClick={() => handleNavClick(item.hash)}
              className="rounded-lg px-3.5 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-[#121C2C] hover:text-[#22D3EE]"
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <ResumeDownloadButton variant="nav" />
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-lg border border-slate-800 bg-[#121C2C] p-2 text-slate-200 transition-colors hover:border-[#22D3EE]/50 hover:text-[#22D3EE] md:hidden"
          aria-expanded={mobileOpen}
          aria-controls={mobileMenuId}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </nav>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div
          id={mobileMenuId}
          className="border-t border-slate-800/80 bg-[#080C14]/95 px-4 pb-5 pt-3 backdrop-blur-md md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.hash}
                type="button"
                onClick={() => handleNavClick(item.hash)}
                className="w-full rounded-lg px-3 py-2.5 text-left text-sm font-medium text-slate-200 transition-colors hover:bg-[#121C2C] hover:text-[#22D3EE]"
              >
                {item.label}
              </button>
            ))}
          </div>
          {profile.resume.available && (
            <div className="mt-4 border-t border-slate-800 pt-4">
              <ResumeDownloadButton variant="outline" className="w-full" />
            </div>
          )}
        </div>
      )}
    </header>
  );
}
