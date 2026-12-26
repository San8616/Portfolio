import { GraduationCap, Calendar, Award } from 'lucide-react';
import { GlowCard } from './GlowCard';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

export function Education({ education }) {
  return (
    <section
      id="education"
      tabIndex={-1}
      className="relative py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="03 / Education"
          title="Education"
          id="education-heading"
        />

        <div className="relative space-y-6 before:absolute before:top-3 before:bottom-3 before:left-5 before:hidden before:w-px before:bg-gradient-to-b before:from-indigo-400/50 before:via-purple-400/25 before:to-transparent sm:before:block">
          {education.map((item, index) => (
            <Reveal key={item.degree} delay={index * 0.08} className="relative sm:pl-14">
              <span
                aria-hidden="true"
                className="absolute top-6 left-2.5 hidden h-5 w-5 items-center justify-center rounded-full border border-indigo-400/60 bg-[#0d0e1a] sm:flex"
              >
                <span className="h-2 w-2 rounded-full bg-indigo-400" />
              </span>

              <GlowCard className="p-6 sm:p-8">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-indigo-400/25 bg-indigo-500/10 text-indigo-300">
                      <GraduationCap className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-semibold text-slate-50">
                        {item.degree}
                      </h3>
                      <p className="mt-1 text-base text-slate-300">
                        {item.institution}
                      </p>
                      <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-400">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="h-4 w-4 text-indigo-300" aria-hidden="true" />
                          <span>{item.period}</span>
                        </span>
                      </div>
                    </div>
                  </div>

                  {item.score && (
                    <div className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-indigo-400/30 bg-indigo-500/10 px-4 py-1.5 text-sm font-semibold text-indigo-200">
                      <Award className="h-4 w-4" aria-hidden="true" />
                      <span>{item.score}</span>
                    </div>
                  )}
                </div>
              </GlowCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

