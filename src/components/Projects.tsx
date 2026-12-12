import { projects } from '../data/projects';
import { ProjectCard } from './ProjectCard';
import { Reveal } from './Reveal';
import { Section } from './Section';

export function Projects() {
  return (
    <Section id="projects" title="Projects" subtitle="Things I've built and contributed while learning.">
      <div className="grid grid--projects">
        {projects.map((project, index) => (
          <Reveal key={project.title} delay={(index % 2) * 80} className="grid__cell">
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
