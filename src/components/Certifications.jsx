import { Award, ExternalLink } from 'lucide-react';
import { GlowCard } from './GlowCard';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

function CertificationLogo({ logo }) {
  if (logo.variant === 'light-wide') {
    return (
      <div className="flex h-12 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white px-2.5 py-1.5 shadow-sm transition-transform duration-200 group-hover:scale-[1.03]">
        <img
          src={logo.src}
          alt={logo.alt}
          width={logo.width}
          height={logo.height}
          loading="lazy"
          decoding="async"
          className="h-full w-auto max-w-[148px] object-contain"
        />
      </div>
    );
  }

  if (logo.variant === 'dark-wide') {
    return (
      <div className="flex h-12 shrink-0 items-center justify-center rounded-xl border border-white/14 bg-[#1f1e2e] px-3 py-1.5 shadow-sm transition-transform duration-200 group-hover:scale-[1.03]">
        <img
          src={logo.src}
          alt={logo.alt}
          width={logo.width}
          height={logo.height}
          loading="lazy"
          decoding="async"
          className="h-full w-auto max-w-[126px] object-contain"
        />
      </div>
    );
  }

  if (logo.variant === 'light-square') {
    return (
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white p-1 shadow-sm transition-transform duration-200 group-hover:scale-[1.03]">
        <img
          src={logo.src}
          alt={logo.alt}
          width={logo.width}
          height={logo.height}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-contain"
        />
      </div>
    );
  }

  if (logo.variant === 'circle') {
    return (
      <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/15 bg-white p-0.5 shadow-sm transition-transform duration-200 group-hover:scale-[1.03]">
        <img
          src={logo.src}
          alt={logo.alt}
          width={logo.width}
          height={logo.height}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-contain"
        />
      </div>
    );
  }

  return (
    <div className="flex h-12 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] p-1.5 transition-transform duration-200 group-hover:scale-[1.03]">
      <img
        src={logo.src}
        alt={logo.alt}
        width={logo.width}
        height={logo.height}
        loading="lazy"
        decoding="async"
        className="h-full w-auto object-contain"
      />
    </div>
  );
}

export function Certifications({ certifications, subtitle }) {
  return (
    <section
      id="certifications"
      tabIndex={-1}
      className="relative py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="06 / Certifications"
          title="Certifications"
          description={subtitle}
          id="certifications-heading"
        />

        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, index) => {
            const hasCredential = Boolean(cert.credentialUrl?.trim());
            const hasLogos = Array.isArray(cert.logos) && cert.logos.length > 0;

            return (
              <li key={cert.title}>
                <Reveal delay={Math.min(index * 0.05, 0.25)} className="h-full">
                  <GlowCard className="group flex h-full flex-col justify-between p-6">
                    <div>
                      <div className="mb-5 flex min-h-12 items-center justify-between gap-3">
                        {hasLogos ? (
                          <div className="flex min-w-0 items-center gap-2.5">
                            {cert.logos.map((logo) => (
                              <CertificationLogo key={logo.src} logo={logo} />
                            ))}
                          </div>
                        ) : (
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-purple-400/25 bg-purple-500/10 text-purple-300 transition-transform duration-200 group-hover:scale-[1.03]">
                            <Award className="h-5 w-5" aria-hidden="true" />
                          </div>
                        )}

                        {cert.date && (
                          <span className="shrink-0 rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-xs text-slate-400">
                            {cert.date}
                          </span>
                        )}
                      </div>

                      <h3 className="font-display text-lg font-semibold leading-snug text-slate-50">
                        {cert.title}
                      </h3>
                      <p className="mt-2 text-sm text-slate-400">{cert.issuer}</p>
                    </div>

                    {hasCredential && (
                      <div className="mt-5 border-t border-white/10 pt-4">
                        <a
                          href={cert.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-indigo-300 transition-colors hover:text-indigo-200"
                        >
                          <span>View Credential</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    )}
                  </GlowCard>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
