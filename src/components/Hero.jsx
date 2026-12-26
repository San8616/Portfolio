import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Download, Pause, Play } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { useTypingEffect } from '../hooks/useTypingEffect';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export function Hero({ personal, social, resume, resumeAvailable }) {
  const prefersReduced = usePrefersReducedMotion();
  const [auroraPaused, setAuroraPaused] = useState(false);
  const { text: typedRole } = useTypingEffect(personal.typingRoles);

  const hasGithub = Boolean(social.github?.trim());
  const hasLinkedin = Boolean(social.linkedin?.trim());
  const hasResume = Boolean(resume.url?.trim()) && resumeAvailable;

  return (
    <section
      id="top"
      className={`relative flex min-h-[100svh] items-center overflow-hidden pt-24 pb-16 ${
        auroraPaused ? 'aurora-paused' : ''
      }`}
    >
      {/* Animated aurora background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="bg-subtle-grid absolute inset-0 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,#000_40%,transparent_100%)]" />
        <div
          className="aurora-orb aurora-orb-1 -top-28 -left-24 h-[28rem] w-[28rem] bg-blue-600/22 sm:h-[36rem] sm:w-[36rem]"
        />
        <div
          className="aurora-orb aurora-orb-2 top-1/4 -right-24 h-[26rem] w-[26rem] bg-purple-600/20 sm:h-[34rem] sm:w-[34rem]"
        />
        <div
          className="aurora-orb aurora-orb-3 -bottom-24 left-1/3 h-[22rem] w-[22rem] bg-indigo-500/18 sm:h-[30rem] sm:w-[30rem]"
        />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#07070c] to-transparent" />
      </div>

      {/* Pause/Play control for persistent aurora animation (WCAG 2.2.2) */}
      {!prefersReduced && (
        <button
          type="button"
          onClick={() => setAuroraPaused((prev) => !prev)}
          aria-label={auroraPaused ? 'Play background animation' : 'Pause background animation'}
          className="absolute right-5 bottom-6 z-20 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#0d0e1a]/75 px-3 py-1.5 text-xs font-medium text-slate-300 backdrop-blur-md transition-colors hover:border-indigo-400/40 hover:text-slate-50 sm:right-8"
        >
          {auroraPaused ? (
            <>
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Play</span>
            </>
          ) : (
            <>
              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Pause</span>
            </>
          )}
        </button>
      )}

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-400/25 bg-indigo-500/10 px-3.5 py-1.5 text-xs font-medium text-indigo-200 backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-blue-300" />
            </span>
            <span>Open to entry-level software developer roles</span>
          </motion.div>

          <motion.h1
            id="hero-heading"
            tabIndex={-1}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-4xl font-bold tracking-tight text-slate-50 outline-none sm:text-6xl lg:text-7xl"
          >
            Hi, I&apos;m{' '}
            <span className="gradient-text">{personal.name}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 font-display text-xl font-medium text-slate-200 sm:text-2xl"
          >
            {personal.tagline}
          </motion.p>

          {/* Subtle typing role indicator */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden="true"
            className="mt-2 flex h-7 items-center font-mono text-sm text-indigo-300 sm:text-base"
          >
            <span className="mr-2 text-slate-500">&gt;</span>
            <span>{typedRole}</span>
            {!prefersReduced && (
              <span className="typing-cursor ml-0.5 inline-block h-4 w-0.5 bg-indigo-300 align-middle" />
            )}
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg"
          >
            {personal.intro}
          </motion.p>

          {/* CTAs + Social icons */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_32px_-12px_rgba(99,102,241,0.75)] transition-all duration-200 hover:brightness-110"
            >
              <span>View My Projects</span>
              <ArrowDownRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            {hasResume && (
              <a
                href={resume.url}
                download={resume.fileName}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-slate-100 backdrop-blur-md transition-colors duration-200 hover:border-indigo-400/45 hover:bg-white/[0.08]"
              >
                <Download className="h-4 w-4 text-indigo-300" aria-hidden="true" />
                <span>{resume.label}</span>
              </a>
            )}

            {(hasGithub || hasLinkedin) && (
              <div className="flex items-center gap-2.5 pl-1">
                {hasGithub && (
                  <a
                    href={social.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub profile"
                    className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-white/12 bg-white/[0.03] text-slate-300 transition-colors duration-200 hover:border-indigo-400/45 hover:bg-indigo-500/10 hover:text-white"
                  >
                    <GitHubIcon className="h-5 w-5" />
                  </a>
                )}
                {hasLinkedin && (
                  <a
                    href={social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn profile"
                    className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-white/12 bg-white/[0.03] text-slate-300 transition-colors duration-200 hover:border-indigo-400/45 hover:bg-indigo-500/10 hover:text-white"
                  >
                    <LinkedInIcon className="h-5 w-5" />
                  </a>
                )}
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

