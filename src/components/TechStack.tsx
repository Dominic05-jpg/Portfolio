import type { CSSProperties } from 'react';
import { techStack } from '../data/techStack';
import { Section } from './Section';

export function TechStack() {
  return (
    <Section id="tech-stack" title="Tech Stack" subtitle="Technologies I've encountered and learned so far.">
      <div className="stack">
        {techStack.map((category) => (
          <div className="stack__row" key={category.title}>
            <h3 className="stack__title">{category.title}</h3>
            <ul className="stack__items" aria-label={category.title}>
              {category.items.map(({ name, icon: Icon, color }) => (
                <li className="chip" key={name} style={{ '--brand': color } as CSSProperties}>
                  <Icon className="chip__icon" aria-hidden="true" />
                  <span>{name}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
