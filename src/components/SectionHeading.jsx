import { Reveal } from './Reveal';

export function SectionHeading({ eyebrow, title, description, id }) {
  return (
    <Reveal className="mb-12 max-w-2xl">
      <p className="mb-2.5 font-mono text-xs font-medium uppercase tracking-[0.2em] text-indigo-300">
        {eyebrow}
      </p>
      <h2
        id={id}
        className="font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl"
      >
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base leading-relaxed text-slate-400">
          {description}
        </p>
      )}
    </Reveal>
  );
}

