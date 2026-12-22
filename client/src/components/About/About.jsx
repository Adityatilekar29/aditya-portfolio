import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import './About.css';

function About() {
  return (
    <section id="about" className="chapter about">
      <div className="chapter-inner">
        <div className="section-label">
          <span className="section-label-title">01 &mdash; ABOUT</span>
          <span className="section-label-meta">PROFILE &amp; APPROACH</span>
        </div>

        <div className="about-grid">
          {/* Left editorial typography & orbit graphic (no invented metrics) */}
          <motion.div
            className="about-visual"
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden="true"
          >
            <div className="about-orbit" />
            <span className="about-word">Code</span>
            <span className="about-word about-word-muted">
              <em>with</em>
            </span>
            <span className="about-word about-word-shift">Clarity</span>
            <p className="eyebrow about-visual-caption">
              MERN STACK &middot; FRONTEND &middot; BACKEND &middot; DATABASES
            </p>
          </motion.div>

          {/* Right editorial introduction */}
          <motion.div
            className="about-copy"
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            <h2 className="glitch-hover">
              Building modern <em>web applications</em> from interface to database.
            </h2>

            <p className="about-lead">
              I&apos;m Aditya Tilekar, a MERN Stack and Full Stack Web Developer focused on
              turning ideas into clean, reliable, and responsive web applications.
            </p>

            <p>
              I enjoy working across the full development lifecycle — crafting readable
              user interfaces with React and Tailwind CSS, designing structured REST APIs
              with Node.js and Express.js, and organizing application data in MongoDB.
            </p>

            <p>
              My approach is simple: understand the problem first, break it into clear
              parts, write beginner-friendly and maintainable code, and keep refining the
              details so the final application feels smooth on every screen.
            </p>

            <Link to="/#work" className="text-link about-cta">
              <span>See selected projects</span>
              <ArrowUpRight size={16} />
            </Link>

            <div className="about-notes">
              <span>MERN STACK</span>
              <span>FULL STACK DEVELOPMENT</span>
              <span>CLEAN ARCHITECTURE</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default About;
