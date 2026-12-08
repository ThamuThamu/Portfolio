import {
  BarChart3,
  Bot,
  Brain,
  Cpu,
  Database,
  FlaskConical,
  GitMerge,
  Layers,
  Link2,
  Network,
  Radio,
  ScanFace,
  Server,
  Sparkles,
} from 'lucide-react';
import type { TechIconId } from '../data/skills';

interface TechIconProps {
  icon: TechIconId;
  className?: string;
}

export function TechIcon({ icon, className = 'h-4 w-4' }: TechIconProps) {
  const lucideProps = { className, 'aria-hidden': true as const };

  switch (icon) {
    case 'python':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
          <path d="M11.9 2C7.8 2 8.1 3.8 8.1 3.8v1.9h3.9v.6H6.5S4 6 4 9.8s2.2 3.7 2.2 3.7h1.3v-1.8s-.1-2.2 2.2-2.2h3.8s2.1 0 2.1-2V4.1S15.9 2 11.9 2Zm-2.1 1.2a.7.7 0 1 1 0 1.4.7.7 0 0 1 0-1.4Z" />
          <path d="M12.1 22c4.1 0 3.8-1.8 3.8-1.8v-1.9H12v-.6h5.5S20 18 20 14.2s-2.2-3.7-2.2-3.7h-1.3v1.8s.1 2.2-2.2 2.2h-3.8s-2.1 0-2.1 2v3.4S8.1 22 12.1 22Zm2.1-1.2a.7.7 0 1 1 0-1.4.7.7 0 0 1 0 1.4Z" />
        </svg>
      );
    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
          <path d="M3 3h18v18H3V3Zm10.8 14.4c.4.8 1.2 1.3 2.4 1.3 1.3 0 2.2-.7 2.2-1.8 0-1-.6-1.5-1.9-2l-.6-.3c-.6-.2-.9-.4-.9-.8 0-.3.3-.6.8-.6.5 0 .8.2 1.1.7l1.3-.8c-.5-.9-1.3-1.3-2.4-1.3-1.4 0-2.3.8-2.3 1.9 0 1 .6 1.5 1.8 2l.6.2c.7.3 1 .5 1 .9 0 .4-.4.7-1 .7-.7 0-1.1-.3-1.4-.9l-1.7.8Zm-4.9.1c.3.7 1 1.2 1.9 1.2 1.2 0 1.9-.7 1.9-1.9v-5h-1.7v4.9c0 .5-.2.7-.6.7s-.6-.2-.8-.6l-1.7.7Z" />
        </svg>
      );
    case 'html':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
          <path d="m4 3 1.4 16.2L12 21l6.6-1.8L20 3H4Zm13.2 4.9H8.8l.2 2.2h8l-.6 6.4-4.4 1.2-4.4-1.2-.3-3.2h2.1l.2 1.6 2.4.6 2.4-.6.3-2.8H7.1L6.5 5.8h10.9l-.2 2.1Z" />
        </svg>
      );
    case 'fastapi':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
          <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm-.5 4.2h4.2l-2.9 4.7h2.9L9.8 18l1.4-5.1H8.4l3.1-6.7Z" />
        </svg>
      );
    case 'streamlit':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
          <path d="M12 4 3 9l9 5 9-5-9-5Zm0 7.2L3 16l9 4.8 9-4.8-9-4.8Z" />
        </svg>
      );
    case 'opencv':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true" className={className}>
          <circle cx="12" cy="6.5" r="3.2" />
          <circle cx="6.8" cy="15.8" r="3.2" />
          <circle cx="17.2" cy="15.8" r="3.2" />
        </svg>
      );
    case 'postgresql':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
          <path d="M12 3C7.6 3 4 4.8 4 7v10c0 2.2 3.6 4 8 4s8-1.8 8-4V7c0-2.2-3.6-4-8-4Zm0 2c3.5 0 6 .9 6 2s-2.5 2-6 2-6-.9-6-2 2.5-2 6-2Zm0 14c-3.5 0-6-.9-6-2v-2.4c1.5.9 3.7 1.4 6 1.4s4.5-.5 6-1.4V17c0 1.1-2.5 2-6 2Z" />
        </svg>
      );
    case 'sqlite':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
          <path d="M5 3h10l4 4v14H5V3Zm9 1.8V8h3.2L14 4.8ZM8 11h8v1.8H8V11Zm0 3.5h8v1.8H8v-1.8Z" />
        </svg>
      );
    case 'git':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
          <path d="M21.4 10.6 13.4 2.6a1.9 1.9 0 0 0-2.7 0L9 4.3l2.2 2.2a2.2 2.2 0 0 1 2.8 2.8l2.1 2.1a2.2 2.2 0 1 1-1.3 1.3l-2-2v5.2a2.2 2.2 0 1 1-1.8 0v-5.3a2.2 2.2 0 0 1-1.2-2.9L7.6 5.6 2.6 10.6a1.9 1.9 0 0 0 0 2.7l8 8a1.9 1.9 0 0 0 2.7 0l8.1-8a1.9 1.9 0 0 0 0-2.7Z" />
        </svg>
      );
    case 'github':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
          <path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.8c-2.8.6-3.4-1.2-3.4-1.2-.5-1.1-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.4 1.1 3 .8.1-.6.3-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.2-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.4 9.4 0 0 1 5 0c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.5.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.9v2.8c0 .3.2.6.7.5A10 10 0 0 0 12 2Z" />
        </svg>
      );
    case 'vscode':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
          <path d="M17.6 2.4 9.4 9.9 5.1 6.7 3 7.8v8.4l2.1 1.1 4.3-3.2 8.2 7.5 3.4-1.6V4l-3.4-1.6Zm-.4 5.1v9L12.6 12l4.6-4.5Z" />
        </svg>
      );
    case 'postman':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
          <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.6 7.4-5.7 5.7-2.8-2.8 1.3-1.3 1.5 1.5 4.4-4.4 1.3 1.3Z" />
        </svg>
      );
    case 'jupyter':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
          <path d="M12 4.5c4.6 0 8.5 2.4 9.6 5.7-1.6-2.2-5.3-3.7-9.6-3.7S4 8 2.4 10.2C3.5 6.9 7.4 4.5 12 4.5Zm0 15c-4.6 0-8.5-2.4-9.6-5.7 1.6 2.2 5.3 3.7 9.6 3.7s8-1.5 9.6-3.7c-1.1 3.3-5 5.7-9.6 5.7Z" />
          <circle cx="17.8" cy="4.2" r="1.4" />
          <circle cx="6.2" cy="19.8" r="1.4" />
        </svg>
      );
    case 'pandas':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
          <rect x="6" y="3" width="2.6" height="7" rx="0.6" />
          <rect x="6" y="13" width="2.6" height="8" rx="0.6" />
          <rect x="10.7" y="6" width="2.6" height="12" rx="0.6" />
          <rect x="15.4" y="3" width="2.6" height="8" rx="0.6" />
          <rect x="15.4" y="14" width="2.6" height="7" rx="0.6" />
        </svg>
      );
    case 'sql':
      return <Database {...lucideProps} />;
    case 'api':
      return <Server {...lucideProps} />;
    case 'websocket':
      return <Radio {...lucideProps} />;
    case 'ml':
      return <Brain {...lucideProps} />;
    case 'matplotlib':
      return <BarChart3 {...lucideProps} />;
    case 'yolo':
      return <Cpu {...lucideProps} />;
    case 'bytetrack':
      return <Network {...lucideProps} />;
    case 'insightface':
      return <ScanFace {...lucideProps} />;
    case 'ollama':
      return <Bot {...lucideProps} />;
    case 'llama':
      return <Sparkles {...lucideProps} />;
    case 'langchain':
      return <Link2 {...lucideProps} />;
    case 'semantic-kernel':
      return <Layers {...lucideProps} />;
    case 'alembic':
      return <GitMerge {...lucideProps} />;
    case 'pytest':
      return <FlaskConical {...lucideProps} />;
    default:
      return <Cpu {...lucideProps} />;
  }
}
