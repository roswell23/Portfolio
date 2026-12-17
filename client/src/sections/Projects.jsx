import ProjectCard from '../components/ProjectCard.jsx';
import SectionTitle from '../components/SectionTitle.jsx';
import { PROJECTS } from '../data/projects.js';

/**
 * Projects showcase section.
 */
function Projects({ projects = PROJECTS }) {
  return (
    <section id="projects" className="section section-alt" aria-labelledby="projects-heading">
      <div className="container">
        <SectionTitle
          eyebrow="[ 03 // SELECTED WORK ]"
          title="Projects"
          lead="Selected web applications and frontend builds."
          titleId="projects-heading"
          className="projects-section-title"
        />

        <div className="projects-grid">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
