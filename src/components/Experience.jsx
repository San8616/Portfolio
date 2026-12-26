import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { GlowCard } from './GlowCard';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

export function Experience({ experience }) {
  return (
    <section
      id="experience"
      tabIndex={-1}
      className="relative py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="04 / Experience"
          title="Experience"
          id="experience-heading"
        />

        <div className="relative space-y-6 before:absolute before:top-3 before:bottom-3 before:left-5 before:hidden before:w-px before:bg-gradient-to-b before:from-blue-400/50 before:via-indigo-400/25 before:to-transparent sm:before:block">
          {experience.map((item, index) => (
            <Reveal
              key={`${item.company}-${item.role}`}
              delay={index * 0.08}
              className="relative sm:pl-14"
            >
              <span
                aria-hidden="true"
                className="absolute top-6 left-2.5 hidden h-5 w-5 items-center justify-center rounded-full border border-blue-400/60 bg-[#0d0e1a] sm:flex"
              >
                <span className="h-2 w-2 rounded-full bg-blue-400" />
              </span>

              <GlowCard className="p-6 sm:p-8">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-blue-400/25 bg-blue-500/10 text-blue-300">
                      <Briefcase className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-display text-xl font-semibold text-slate-50">
                        {item.role}
                      </h3>
                      <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-base">
                        <p className="font-medium text-indigo-200">
                          {item.company}
                        </p>
                        {item.location && (
                          <span className="inline-flex items-center gap-1 text-sm text-slate-400">
                            <MapPin className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                            <span>{item.location}</span>
                          </span>
                        )}
                      </div>

                      {item.highlights?.length > 0 ? (
                        <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-300 sm:text-base">
                          {item.highlights.map((point) => (
                            <li key={point} className="flex items-start gap-2.5">
                              <span
                                aria-hidden="true"
                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400"
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        item.summary && (
                          <p className="mt-3 text-base leading-relaxed text-slate-300">
                            {item.summary}
                          </p>
                        )
                      )}

                      {item.technologies?.length > 0 && (
                        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies used">
                          {item.technologies.map((tech) => (
                            <li
                              key={tech}
                              className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs text-slate-300"
                            >
                              {tech}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>

                  <span className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-sm text-slate-300">
                    <Calendar className="h-4 w-4 text-blue-300" aria-hidden="true" />
                    <span>{item.period}</span>
                  </span>
                </div>
              </GlowCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

