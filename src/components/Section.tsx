import type { SectionProps } from '../types';
import { Reveal } from './Reveal';

/** Shared wrapper: anchor id, heading, optional subtitle, fade-in. */
export function Section({ id, title, subtitle, children }: SectionProps) {
  const headingId = `${id}-title`;

  return (
    <section id={id} className="section" aria-labelledby={headingId}>
      <Reveal>
        <header className="section__head">
          <h2 id={headingId}>{title}</h2>
          {subtitle && <p className="section__subtitle">{subtitle}</p>}
        </header>
        {children}
      </Reveal>
    </section>
  );
}
