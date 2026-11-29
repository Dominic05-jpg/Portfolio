import { experiences } from '../data/experiences';
import { Section } from './Section';

export function Experiences() {
  return (
    <Section id="experiences" title="Experiences" subtitle="Technical learning and hands-on practice.">
      <ol className="timeline">
        {experiences.map((entry) => (
          <li className="timeline__item" key={`${entry.kind}-${entry.title}`}>
            <span className="timeline__dot" aria-hidden="true" />
            <div className="timeline__meta">
              <span className="timeline__kind">{entry.kind}</span>
              <span className="timeline__period">{entry.period}</span>
            </div>
            <h3 className="timeline__title">{entry.title}</h3>
            <p className="timeline__place">{entry.place}</p>
            <ul className="timeline__points">
              {entry.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  );
}
