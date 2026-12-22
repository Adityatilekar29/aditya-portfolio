import { motion } from 'framer-motion';
import './TechStack.css';

/* Only confirmed technologies from Aditya's stack */
const stackGroups = [
  {
    index: '01',
    title: 'Frontend',
    subtitle: 'Interfaces & Styling',
    items: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Tailwind CSS'],
  },
  {
    index: '02',
    title: 'Backend',
    subtitle: 'Servers & APIs',
    items: ['Node.js', 'Express.js', 'REST APIs'],
  },
  {
    index: '03',
    title: 'Database',
    subtitle: 'Data Storage',
    items: ['MongoDB'],
  },
  {
    index: '04',
    title: 'Tools',
    subtitle: 'Workflow & Version Control',
    items: ['Git', 'GitHub', 'VS Code'],
  },
];

function TechStack() {
  return (
    <section id="skills" className="chapter stack-section">
      <div className="chapter-inner">
        <div className="section-label">
          <span className="section-label-title">05 &mdash; TECH STACK</span>
          <span className="section-label-meta">CONFIRMED TECHNOLOGIES</span>
        </div>

        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="glitch-hover">
            Tools and <em>technologies</em> I work with.
          </h2>
          <p>
            Grouped clearly across the frontend, backend, database, and everyday
            development tools.
          </p>
        </motion.div>

        <div className="stack-grid">
          {stackGroups.map((group, index) => (
            <motion.div
              key={group.title}
              className="stack-card"
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div className="stack-card-head">
                <span className="stack-index">{group.index}</span>
                <span className="stack-subtitle">{group.subtitle}</span>
              </div>

              <h3>{group.title}</h3>

              <ul className="stack-items">
                {group.items.map((item) => (
                  <li key={item} className="stack-item">
                    <span className="stack-dot" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TechStack;
