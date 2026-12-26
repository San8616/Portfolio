import { ArrowUp, Mail } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

export function Footer({ personal, social }) {
  const hasEmail = Boolean(social.email?.trim());
  const hasGithub = Boolean(social.github?.trim());
  const hasLinkedin = Boolean(social.linkedin?.trim());
  const hasSocials = hasEmail || hasGithub || hasLinkedin;

  const scrollToTop = () => {
    window.scrollTo({ top: 0 });
  };

  return (
    <footer className="border-t border-white/10 bg-[#05050a]/80">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 py-10 sm:flex-row sm:px-8">
        <p className="text-sm text-slate-400">
          Copyright &copy; {personal.copyrightYear} {personal.name}
        </p>

        <div className="flex items-center gap-3">
          {hasSocials && (
            <div className="flex items-center gap-2">
              {hasEmail && (
                <a
                  href={`mailto:${social.email}`}
                  aria-label="Send email"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-400 transition-colors hover:border-indigo-400/40 hover:text-slate-100"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
              {hasGithub && (
                <a
                  href={social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-400 transition-colors hover:border-indigo-400/40 hover:text-slate-100"
                >
                  <GitHubIcon className="h-4 w-4" />
                </a>
              )}
              {hasLinkedin && (
                <a
                  href={social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-400 transition-colors hover:border-indigo-400/40 hover:text-slate-100"
                >
                  <LinkedInIcon className="h-4 w-4" />
                </a>
              )}
            </div>
          )}

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 text-sm font-medium text-slate-300 transition-colors hover:border-indigo-400/40 hover:text-white"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
            <span>Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}

