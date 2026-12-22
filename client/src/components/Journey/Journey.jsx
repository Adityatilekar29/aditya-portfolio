import { motion } from 'framer-motion';
import './Journey.css';

/*
  Editable Timeline Entries
  -------------------------
  Update dates, institution names, and milestones here whenever you are ready.
  No unconfirmed dates or qualifications are invented.
*/
const milestones = [
  {
    label: 'EDUCATION · EDITABLE',
    title: 'Academic Background',
    description:
      'Add your degree, college or university name, and study duration here.',
  },
  {
    label: 'LEARNING · EDITABLE',
    title: 'MERN Stack Foundations',
    description:
      'Focused on building strong fundamentals in HTML, CSS, JavaScript, React.js, Tailwind CSS, Node.js, Express.js, REST APIs, and MongoDB.',
  },
  {
    label: 'DEVELOPMENT PROJECTS · EDITABLE',
    title: 'Hands-On Web Applications',
    description:
      'Built and published full-stack and frontend projects on GitHub including PropNest, Cravekart, EduLearn, and Media Search App.',
  },
  {
    label: 'MILESTONES · EDITABLE',
    title: 'Ongoing Growth & Next Steps',
    description:
      'Add your key certifications, workshops, or future development milestones here as you complete them.',
  },
];

function Journey() {
  return (
    <section id="journey" className="chapter journey-section">
      <div className="chapter-inner">
        <div className="section-label">
          <span className="section-label-title">06 &mdash; MY JOURNEY</span>
          <span className="section-label-meta">EDITABLE TIMELINE</span>
        </div>

        <div className="journey-grid">
          <motion.div
            className="journey-intro"
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <h2 className="glitch-hover">
              Learning by <em>building</em>, step by step.
            </h2>
            <p>
              A simple timeline covering education, core learning, real projects, and
              milestones. Every entry can be edited directly in{' '}
              <code>Journey.jsx</code> as you add confirmed dates.
            </p>
          </motion.div>

          <div className="journey-timeline">
            {milestones.map((item, index) => (
              <motion.article
                key={item.title}
                className="journey-item"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <span className="journey-label">{item.label}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Journey;
