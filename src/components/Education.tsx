import { education } from '../data/education';
import { Section } from './Section';

export function Education() {
  return (
    <Section id="education" title="Education">
      <ul className="education">
        {education.map((entry) => (
          <li className="education__item" key={entry.school}>
            {entry.logo ? (
              <img className="education__logo" src={entry.logo} alt={`${entry.school} logo`} />
            ) : (
              <span className="education__logo education__logo--monogram" aria-hidden="true">
                {entry.monogram}
              </span>
            )}
            <div>
              <h3>{entry.school}</h3>
              <p className="education__degree">{entry.degree}</p>
              <p className="education__status">{entry.status}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
