import { ExternalLink, FolderKanban } from 'lucide-react';
import { GitHubIcon } from './BrandIcons';
import { GlowCard } from './GlowCard';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

export function Projects({ projects, subtitle }) {
  const hasProjects = Array.isArray(projects) && projects.length > 0;
  const gridCols = hasProjects && projects.length >= 3 ? 'md:grid-cols-2 lg:grid-cols-3' : 'md:grid-cols-2';

  return (
    <section
      id="projects"
      tabIndex={-1}
      className="relative py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="05 / Projects"
          title="Projects"
          description={subtitle}
          id="projects-heading"
        />

        {hasProjects ? (
          <ul className={`grid gap-6 ${gridCols}`}>
            {projects.map((project, index) => {
              const hasGithub = Boolean(project.githubUrl?.trim());
              const hasLive = Boolean(project.liveUrl?.trim());
              const hasImage = Boolean(project.image?.trim());

              return (
                <li key={project.name}>
                  <Reveal delay={index * 0.06} className="h-full">
                    <GlowCard className="flex h-full flex-col overflow-hidden">
                      {hasImage && (
                        <div className="aspect-video w-full overflow-hidden border-b border-white/10 bg-[#0b0c16]">
                          <img
                            src={project.image}
                            alt={`${project.name} preview`}
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                          />
                        </div>
                      )}

                      <div className="flex flex-1 flex-col p-6 sm:p-7">
                        {(project.category || project.period) && (
                          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                            {project.category && (
                              <span className="font-mono uppercase tracking-wider text-indigo-300">
                                {project.category}
                              </span>
                            )}
                            {project.period && (
                              <span className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 text-slate-400">
                                {project.period}
                              </span>
                            )}
                          </div>
                        )}
                        <h3 className="font-display text-xl font-semibold text-slate-50">
                          {project.name}
                        </h3>
                        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-400 sm:text-base">
                          {project.description}
                        </p>

                        {project.technologies?.length > 0 && (
                          <ul
                            className="mt-5 flex flex-wrap gap-2"
                            aria-label={`Technologies used in ${project.name}`}
                          >
                            {project.technologies.map((tech) => (
                              <li
                                key={tech}
                                className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-xs text-indigo-200"
                              >
                                {tech}
                              </li>
                            ))}
                          </ul>
                        )}

                        {(hasGithub || hasLive) && (
                          <div className="mt-6 flex flex-wrap gap-3 border-t border-white/10 pt-5">
                            {hasGithub && (
                              <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-white/12 bg-white/[0.04] px-4 text-sm font-medium text-slate-200 transition-colors hover:border-indigo-400/45 hover:text-white"
                              >
                                <GitHubIcon className="h-4 w-4" />
                                <span>GitHub</span>
                              </a>
                            )}
                            {hasLive && (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-indigo-500/20 border border-indigo-400/35 px-4 text-sm font-medium text-indigo-100 transition-colors hover:bg-indigo-500/30"
                              >
                                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                                <span>Live Demo</span>
                              </a>
                            )}
                          </div>
                        )}
                      </div>
                    </GlowCard>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        ) : (
          <Reveal>
            <GlowCard className="mx-auto max-w-2xl p-8 text-center sm:p-12">
              <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-indigo-400/25 bg-indigo-500/10 text-indigo-300">
                <FolderKanban className="h-7 w-7" aria-hidden="true" />
              </div>
              <h3 className="font-display text-2xl font-semibold text-slate-50">
                Project coming soon
              </h3>
              <p className="mx-auto mt-3 max-w-md text-base leading-relaxed text-slate-400">
                New projects are currently in progress and will be showcased here with live demos and source code once published.
              </p>
            </GlowCard>
          </Reveal>
        )}
      </div>
    </section>
  );
}

