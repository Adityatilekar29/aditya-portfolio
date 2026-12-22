import { motion } from 'framer-motion';
import './HowIWork.css';

const steps = [
  {
    number: '01',
    title: 'Understand the problem',
    description:
      'Clarify the goal, the users, and the core features needed before writing a single line of code.',
  },
  {
    number: '02',
    title: 'Plan the solution',
    description:
      'Break the project into manageable components, pages, API endpoints, and database models.',
  },
  {
    number: '03',
    title: 'Design and develop',
    description:
      'Build clean, responsive frontend interfaces alongside structured backend routes and clear data flow.',
  },
  {
    number: '04',
    title: 'Test and improve',
    description:
      'Check responsiveness, fix edge cases, verify API responses, and refine the user experience.',
  },
];

function HowIWork() {
  return (
    <section id="process" className="chapter process-section">
      <div className="chapter-inner">
        <div className="section-label">
          <span className="section-label-title">04 &mdash; HOW I WORK</span>
          <span className="section-label-meta">DEVELOPMENT PROCESS</span>
        </div>

        <div className="process-grid">
          <motion.div
            className="process-intro"
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <h2 className="glitch-hover">
              A clear, steady <em>workflow</em> from idea to working app.
            </h2>
            <p>
              I prefer straightforward steps that keep code organized, easy to read, and
              dependable as a project grows.
            </p>
          </motion.div>

          <ol className="process-steps">
            {steps.map((step, index) => (
              <motion.li
                key={step.number}
                className="process-step"
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <span className="process-step-circle">{step.number}</span>
                <div className="process-step-body">
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export default HowIWork;
