import { SkillIcon } from './BrandIcons';
import { GlowCard } from './GlowCard';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

export function Skills({ skills }) {
  return (
    <section
      id="skills"
      tabIndex={-1}
      className="relative py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="02 / Skills"
          title="Technical Skills"
          description="Core web technologies, databases, generative AI, testing, and version control tools I work with."
          id="skills-heading"
        />

        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {skills.map((skill, index) => (
            <li key={skill.name}>
              <Reveal delay={Math.min(index * 0.04, 0.32)} className="h-full">
                <GlowCard className="group flex h-full items-center gap-3.5 p-4 sm:p-5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] transition-transform duration-200 group-hover:scale-105 group-hover:border-indigo-400/35">
                    <SkillIcon name={skill.icon} className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold leading-snug text-slate-100 sm:text-base">
                      {skill.name}
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-400">
                      {skill.category}
                    </p>
                  </div>
                </GlowCard>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

