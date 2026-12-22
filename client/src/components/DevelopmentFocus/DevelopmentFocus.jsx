import { motion } from 'framer-motion';
import { Code2, Database, Layers } from 'lucide-react';
import './DevelopmentFocus.css';

const focusAreas = [
  {
    number: '01',
    title: 'Frontend Development',
    icon: Code2,
    description:
      'Building responsive, clean, and interactive user interfaces using HTML, CSS, JavaScript, React.js, and Tailwind CSS so applications look and feel great across desktop, tablet, and mobile screens.',
    tags: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Tailwind CSS'],
  },
  {
    number: '02',
    title: 'Backend Development',
    icon: Database,
    description:
      'Creating structured server-side logic, REST APIs, and database connections with Node.js, Express.js, and MongoDB to handle requests, validate data, and keep applications reliable.',
    tags: ['Node.js', 'Express.js', 'REST APIs', 'MongoDB'],
  },
  {
    number: '03',
    title: 'Full Stack Development',
    icon: Layers,
    description:
      'Connecting frontend interfaces with backend APIs and databases into complete, end-to-end web applications — from planning data flow to testing and refining the final user experience.',
    tags: ['MERN Stack', 'API Integration', 'End-to-End Flow'],
  },
];

function DevelopmentFocus() {
  return (
    <section id="focus" className="chapter focus">
      <div className="chapter-inner">
        <div className="section-label">
          <span className="section-label-title">02 &mdash; DEVELOPMENT FOCUS</span>
          <span className="section-label-meta">WHAT I BUILD</span>
        </div>

        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="glitch-hover">
            Focused on the <em>core pillars</em> of web engineering.
          </h2>
          <p>
            Simple, practical development across the interface, the server, and the full
            application lifecycle.
          </p>
        </motion.div>

        <div className="focus-grid">
          {focusAreas.map((area, index) => {
            const Icon = area.icon;
            return (
              <motion.article
                key={area.number}
                className="focus-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.65,
                  delay: index * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <div className="focus-card-top">
                  <span className="focus-number">{area.number}</span>
                  <span className="focus-icon-wrap" aria-hidden="true">
                    <Icon size={20} strokeWidth={1.6} />
                  </span>
                </div>

                <h3>{area.title}</h3>
                <p>{area.description}</p>

                <div className="focus-tags">
                  {area.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default DevelopmentFocus;
