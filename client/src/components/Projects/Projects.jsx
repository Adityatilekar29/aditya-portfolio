import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import projects from '../../data/projects.js';
import ProjectCard from './ProjectCard.jsx';
import './Projects.css';

function Projects() {
  return (
    <section id="work" className="chapter projects-section">
      <div className="chapter-inner">
        <div className="section-label">
          <span className="section-label-title">03 &mdash; SELECTED WORK</span>
          <span className="section-label-meta">
            CURATED REPOSITORIES ({String(projects.length).padStart(2, '0')})
          </span>
        </div>

        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="glitch-hover">
            Selected <em>projects</em> built with intent.
          </h2>
          <p>
            A curated selection of web applications from my GitHub profile. You can add,
            edit, or remove projects anytime in <code>client/src/data/projects.js</code>.
          </p>
        </motion.div>

        <div className="projects-list">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        <motion.div
          className="projects-more"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
        >
          <span>Want to explore more code and practice repositories?</span>
          <a
            href="https://github.com/Adityatilekar29"
            target="_blank"
            rel="noreferrer"
            className="text-link"
          >
            <span>View GitHub Profile</span>
            <ArrowUpRight size={16} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

export default Projects;
