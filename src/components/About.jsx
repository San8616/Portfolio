import { GlowCard } from './GlowCard';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

export function About({ about }) {
  return (
    <section
      id="about"
      tabIndex={-1}
      className="relative py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="01 / About"
          title="About Me"
          id="about-heading"
        />

        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <Reveal className="lg:col-span-7">
            <GlowCard className="p-6 sm:p-8">
              <div className="space-y-4 text-base leading-[1.75] text-slate-300 sm:text-lg">
                {about.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </GlowCard>
          </Reveal>

          <div className="grid grid-cols-2 gap-4 lg:col-span-5">
            {about.highlights.map((item, index) => (
              <Reveal key={item.label} delay={index * 0.06}>
                <GlowCard className="flex h-full flex-col justify-between p-5">
                  <span className="font-mono text-xs uppercase tracking-wider text-slate-400">
                    {item.label}
                  </span>
                  <span className="mt-3 font-display text-lg font-semibold text-slate-50 sm:text-xl">
                    {item.value}
                  </span>
                </GlowCard>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

