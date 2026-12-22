import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';

/* Renders either a real screenshot (when project.image is set) or a crisp editorial preview */
function ProjectVisual({ project }) {
  if (project.image) {
    return (
      <div className="project-preview-media">
        <img src={project.image} alt={`${project.title} preview`} className="project-preview-img" />
      </div>
    );
  }

  return (
    <div className={`project-artwork project-artwork-${project.visualType || 'default'}`}>
      <div className="artwork-grid-lines" aria-hidden="true" />
      <div className="artwork-orbits" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>

      <div className="artwork-center">
        <span className="artwork-kicker">{project.index} // REPOSITORY</span>
        <span className="artwork-wordmark">{project.title}</span>
        <span className="artwork-sub">{project.metaNote}</span>
      </div>
    </div>
  );
}

function ProjectCard({ project, index }) {
  const isReversed = index % 2 === 1;

  return (
    <motion.article
      className={`project-row ${isReversed ? 'project-row-reversed' : ''}`}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Browser-framed visual preview */}
      <a
        href={project.liveUrl || project.githubUrl}
        target="_blank"
        rel="noreferrer"
        className="project-frame-link"
        aria-label={`Open ${project.title} ${project.liveUrl ? 'live demo' : 'GitHub repository'}`}
      >
        <div className="project-frame">
          <div className="project-browser-bar">
            <span className="browser-dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span className="browser-url">{project.displayLabel}</span>
            <span className="browser-type">{project.liveUrl ? 'LIVE' : 'CODE'}</span>
          </div>

          <div className="project-visual-area">
            <ProjectVisual project={project} />
            <span className="project-corner-arrow" aria-hidden="true">
              <ArrowUpRight size={18} />
            </span>
          </div>

          <div className="project-artifact-footer">
            <span>{project.category}</span>
            <span>{project.metaNote}</span>
          </div>
        </div>
      </a>

      {/* Editorial project copy & links */}
      <div className="project-copy">
        <div className="project-meta">
          <span className="project-index">{project.index}</span>
          <span className="project-category">{project.category}</span>
        </div>

        <h3 className="glitch-hover">{project.title}</h3>
        <p className="project-description">{project.description}</p>

        <div className="project-tags">
          {project.technologies.map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>

        <div className="project-actions">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="project-btn project-btn-github"
          >
            <Github size={16} />
            <span>GitHub</span>
          </a>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="project-btn project-btn-live"
            >
              <span>Live Demo</span>
              <ExternalLink size={15} />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default ProjectCard;
