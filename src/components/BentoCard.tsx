import type { ReactNode } from 'react';

interface BentoCardProps {
  children: ReactNode;
  className?: string;
  accent?: 'cyan' | 'violet' | 'neutral';
  interactive?: boolean;
}

export function BentoCard({
  children,
  className = '',
  accent = 'neutral',
  interactive = true,
}: BentoCardProps) {
  const accentRing =
    accent === 'cyan'
      ? 'hover:border-[#22D3EE]/40'
      : accent === 'violet'
        ? 'hover:border-[#8B5CF6]/40'
        : 'hover:border-slate-600/60';

  return (
    <div
      className={`bento-card rounded-2xl p-6 ${
        interactive ? `bento-card-hover ${accentRing}` : ''
      } ${className}`}
    >
      {children}
    </div>
  );
}
