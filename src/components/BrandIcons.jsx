import {
  Database,
  Sparkles,
  TerminalSquare,
  ShieldCheck,
} from 'lucide-react';

export function GitHubIcon({ className = 'w-5 h-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

export function LinkedInIcon({ className = 'w-5 h-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14Zm-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75ZM6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68Zm1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

export function SkillIcon({ name, className = 'w-6 h-6' }) {
  switch (name) {
    case 'html':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <path d="M3 2l1.6 18L12 22l7.4-2L21 2H3Z" stroke="#fb923c" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M16.5 7.5H7.8l.4 4.2h7.8l-.5 4.9-3.5 1-3.5-1-.2-2.2" stroke="#fdba74" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'css':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <path d="M3 2l1.6 18L12 22l7.4-2L21 2H3Z" stroke="#60a5fa" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M7.5 7.5h9l-.5 4.2H8.5m7.5 0-.4 4.9-3.6 1-3.5-1-.2-2.1" stroke="#93c5fd" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <rect x="3" y="3" width="18" height="18" rx="3" stroke="#facc15" strokeWidth="1.6" />
          <path d="M10.5 9.5V15a2 2 0 0 1-2 2h-.8" stroke="#fde047" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M17.2 10.7a1.8 1.8 0 0 0-1.9-1.2c-1.1 0-1.9.6-1.9 1.6 0 1 .7 1.4 2 1.8 1.3.4 2 .9 2 2s-.9 2.1-2.2 2.1c-1.1 0-1.9-.5-2.3-1.4" stroke="#fde047" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <circle cx="12" cy="12" r="2" fill="#38bdf8" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.7" stroke="#38bdf8" strokeWidth="1.5" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.7" stroke="#38bdf8" strokeWidth="1.5" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.7" stroke="#38bdf8" strokeWidth="1.5" transform="rotate(120 12 12)" />
        </svg>
      );
    case 'nextjs':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <circle cx="12" cy="12" r="9.5" stroke="#e2e8f0" strokeWidth="1.6" />
          <path d="M9 16V8l7.5 9.8" stroke="#f8fafc" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15 8v5" stroke="#f8fafc" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'python':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <path d="M12 3c-3 0-3.2 1.3-3.2 2.8v2h6.4v1H6.5C4.5 8.8 3 10.1 3 12.6s1.2 3.8 3.2 3.8h1.5v-2.2c0-1.9 1.5-3.4 3.4-3.4h4.5c1.5 0 2.6-1.2 2.6-2.7V5.8C18.2 4.1 15.8 3 12 3Z" stroke="#60a5fa" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M12 21c3 0 3.2-1.3 3.2-2.8v-2H8.8v-1h8.7c2 0 3.5-1.3 3.5-3.8s-1.2-3.8-3.2-3.8h-1.5v2.2c0 1.9-1.5 3.4-3.4 3.4H8.4c-1.5 0-2.6 1.2-2.6 2.7v2.3C5.8 19.9 8.2 21 12 21Z" stroke="#facc15" strokeWidth="1.5" strokeLinejoin="round" />
          <circle cx="10.2" cy="5.6" r="0.8" fill="#60a5fa" />
          <circle cx="13.8" cy="18.4" r="0.8" fill="#facc15" />
        </svg>
      );
    case 'sql':
      return <Database className={`${className} text-indigo-300`} aria-hidden="true" strokeWidth={1.7} />;
    case 'mysql':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <ellipse cx="12" cy="6" rx="7.5" ry="2.8" stroke="#38bdf8" strokeWidth="1.6" />
          <path d="M4.5 6v6c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8V6" stroke="#38bdf8" strokeWidth="1.6" />
          <path d="M4.5 12v6c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8v-6" stroke="#fb923c" strokeWidth="1.6" />
        </svg>
      );
    case 'genai':
      return <Sparkles className={`${className} text-purple-300`} aria-hidden="true" strokeWidth={1.7} />;
    case 'prompt':
      return <TerminalSquare className={`${className} text-violet-300`} aria-hidden="true" strokeWidth={1.7} />;
    case 'testing':
      return <ShieldCheck className={`${className} text-emerald-300`} aria-hidden="true" strokeWidth={1.7} />;
    case 'git':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <circle cx="6.5" cy="6" r="2.2" stroke="#f97316" strokeWidth="1.6" />
          <circle cx="6.5" cy="18" r="2.2" stroke="#f97316" strokeWidth="1.6" />
          <circle cx="17.5" cy="12" r="2.2" stroke="#a78bfa" strokeWidth="1.6" />
          <path d="M6.5 8.2v7.6" stroke="#f97316" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M6.5 15.8c0-2.6 2.2-3.8 5.2-3.8h3.6" stroke="#cbd5e1" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    default:
      return <Sparkles className={`${className} text-indigo-300`} aria-hidden="true" strokeWidth={1.7} />;
  }
}

