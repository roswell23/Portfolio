import { ArrowUpRight, Github } from 'lucide-react';

/**
 * Reusable project showcase card with a compact technical summary and dual CTAs.
 */
function ProjectCard({ project, index = 0 }) {
  const {
    name,
    category,
    description,
    techStack,
    image,
    imageAlt,
    githubUrl,
    liveUrl,
  } = project;

  const displayIndex = String(index + 1).padStart(2, '0');

  const hasTechStack = Array.isArray(techStack) && techStack.length > 0;
  const hasImage = typeof image === 'string' && image.trim().length > 0;
  const hasGithub = typeof githubUrl === 'string' && githubUrl.trim().length > 0;
  const hasLive = typeof liveUrl === 'string' && liveUrl.trim().length > 0;

  return (
    <article className="project-card spotlight-card group">
      {hasImage ? (
        <div className="project-card-media">
          <img
            className="project-card-image"
            src={image}
            alt={imageAlt || `${name} screenshot`}
            loading="lazy"
          />
        </div>
      ) : (
        <div
          className="project-card-media project-card-placeholder"
          role="img"
          aria-label={imageAlt || `${name} preview coming soon`}
        >
          <span>{name}</span>
          <small>PREVIEW COMING SOON</small>
        </div>
      )}

      <div className="project-card-body flex flex-col h-full">
        <div className="project-card-meta">
          <span className="project-card-eyebrow">
            <span>{displayIndex}</span>
            <span aria-hidden="true">//</span>
            <span>{category}</span>
          </span>
          {hasLive ? <span className="project-status-badge">Live</span> : null}
        </div>

        <h3 className="project-card-title">{name}</h3>
        <p className="project-card-description">{description}</p>

        {hasTechStack ? (
          <ul className="project-tech-list" aria-label={`${name} technology stack`}>
            {techStack.map((tech) => (
              <li key={tech} className="project-tech-pill">
                {tech}
              </li>
            ))}
          </ul>
        ) : null}

        <div className="project-card-links mt-auto pt-4">
          <a
            href={hasLive ? liveUrl : '#'}
            target={hasLive ? '_blank' : undefined}
            rel={hasLive ? 'noopener noreferrer' : undefined}
            aria-disabled={hasLive ? undefined : 'true'}
            onClick={hasLive ? undefined : (event) => event.preventDefault()}
            className="btn btn-primary project-link-btn"
            aria-label={`Live deployment for ${name}`}
          >
            <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden="true" />
            <span>Live Demo</span>
          </a>

          <a
            href={hasGithub ? githubUrl : '#'}
            target={hasGithub ? '_blank' : undefined}
            rel={hasGithub ? 'noopener noreferrer' : undefined}
            aria-disabled={hasGithub ? undefined : 'true'}
            onClick={hasGithub ? undefined : (event) => event.preventDefault()}
            className="btn btn-secondary project-link-btn"
            aria-label={`GitHub repository for ${name}`}
          >
            <Github size={16} strokeWidth={1.5} aria-hidden="true" />
            <span>Source Code</span>
          </a>
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;
