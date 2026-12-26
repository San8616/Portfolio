import { Download, FileText } from 'lucide-react';
import { GlowCard } from './GlowCard';
import { Reveal } from './Reveal';

export function Resume({ resume, resumeAvailable }) {
  const canDownload = Boolean(resume.url?.trim()) && resumeAvailable;

  return (
    <section
      id="resume"
      tabIndex={-1}
      className="relative py-12 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <GlowCard className="relative overflow-hidden p-7 sm:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-indigo-500/15 blur-3xl"
            />
            <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-indigo-400/30 bg-indigo-500/10 text-indigo-300">
                  <FileText className="h-6 w-6" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-indigo-300">
                    Resume
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
                    Download My Resume
                  </h2>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base">
                    {canDownload
                      ? 'Grab a concise PDF copy of my education, experience, skills, and certifications.'
                      : 'The downloadable PDF resume has not been uploaded yet. Place your file at public/resume.pdf to enable this button.'}
                  </p>
                </div>
              </div>

              {canDownload && (
                <a
                  href={resume.url}
                  download={resume.fileName}
                  className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_32px_-12px_rgba(99,102,241,0.7)] transition-all duration-200 hover:brightness-110"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>{resume.label}</span>
                </a>
              )}
            </div>
          </GlowCard>
        </Reveal>
      </div>
    </section>
  );
}

