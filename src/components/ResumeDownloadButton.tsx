import { Download } from 'lucide-react';
import { profile } from '../data/profile';
import { resolvePublicAsset } from '../data/projects';

interface ResumeDownloadButtonProps {
  variant?: 'primary' | 'outline' | 'nav';
  className?: string;
}

export function ResumeDownloadButton({
  variant = 'outline',
  className = '',
}: ResumeDownloadButtonProps) {
  if (!profile.resume.available) {
    return null;
  }

  const href = resolvePublicAsset(profile.resume.relativePath);
  const baseStyles =
    'inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors focus-visible:outline-2 focus-visible:outline-[#22D3EE] focus-visible:outline-offset-2';

  const variantStyles = {
    primary:
      'bg-[#22D3EE] text-[#080C14] hover:bg-[#38BDF8] px-5 py-2.5 text-sm font-semibold',
    outline:
      'border border-[#22D3EE]/40 bg-[#22D3EE]/10 text-[#22D3EE] hover:bg-[#22D3EE]/20 px-4 py-2 text-sm',
    nav: 'border border-slate-700/80 bg-[#121C2C] text-slate-100 hover:border-[#22D3EE]/50 hover:text-[#22D3EE] px-3.5 py-1.5 text-xs sm:text-sm',
  }[variant];

  return (
    <a
      href={href}
      download={profile.resume.filename}
      className={`${baseStyles} ${variantStyles} ${className}`}
    >
      <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>Download Resume</span>
    </a>
  );
}
