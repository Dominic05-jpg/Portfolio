import { FaArrowUpRightFromSquare, FaGithub } from 'react-icons/fa6';
import type { Project } from '../types';
import { Button } from './Button';
import { ImagePlaceholder } from './ImagePlaceholder';

export function ProjectCard({ project }: { project: Project }) {
  const { title, description, tags, icon: Icon, image, imageAlt, projectUrl, repoUrl } = project;

  return (
    <article className="card project">
      <ImagePlaceholder
        src={image}
        alt={imageAlt ?? `${title} thumbnail`}
        icon={<Icon />}
        label="Project thumbnail"
      />
      <div className="project__body">
        <h3>{title}</h3>
        <p className="project__description">{description}</p>
        <ul className="tags" aria-label="Technologies and topics">
          {tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        <div className="project__actions">
          <Button variant="primary" href={projectUrl} icon={<FaArrowUpRightFromSquare />} unavailableHint="Project link not available yet">
            View Project
          </Button>
          <Button href={repoUrl} icon={<FaGithub />} unavailableHint="Repository link not available yet">
            GitHub Repository
          </Button>
        </div>
      </div>
    </article>
  );
}
