import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import HeroVisual from './HeroVisual.jsx';
import './Hero.css';

const marqueeItems = [
  'MERN Stack',
  'React.js',
  'Node.js',
  'Express.js',
  'MongoDB',
  'Tailwind CSS',
  'REST APIs',
  'JavaScript',
  'Full Stack Web Development',
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.15,
    },
  },
};

const fadeUpVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.78, ease: [0.22, 1, 0.36, 1] },
  },
};

function Hero() {
  return (
    <section id="top" className="hero">
      {/* Subtle vertical editorial grid lines */}
      <div className="hero-grid" aria-hidden="true" />

      {/* Abstract background / visual component (swap in photo later via HeroVisual) */}
      <HeroVisual />

      {/* Left vertical editorial note (visible on wider screens) */}
      <motion.div
        className="hero-side-note"
        aria-hidden="true"
        initial={{ opacity: 0, x: -16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.65 }}
      >
        <span>01 / BUILD</span>
        <span>+</span>
        <span>
          WEB
          <br />
          SYSTEMS
        </span>
      </motion.div>

      <div className="hero-inner">
        {/* Top micro metadata bar */}
        <motion.div
          className="hero-topline"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1 }}
        >
          <span className="hero-topline-left">
            <i className="live-dot" aria-hidden="true" />
            PORTFOLIO — ADITYA TILEKAR
          </span>
          <span className="hero-topline-right">FULL STACK WEB DEVELOPER</span>
        </motion.div>

        {/* Center editorial typography stack */}
        <motion.div
          className="hero-content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.p className="hero-kicker" variants={fadeUpVariants}>
            <span className="tiny-cross" aria-hidden="true">
              +
            </span>
            MERN STACK DEVELOPER
          </motion.p>

          <motion.h1 className="hero-title glitch-hover" variants={fadeUpVariants}>
            ADITYA <em>TILEKAR</em>
          </motion.h1>

          <motion.p className="hero-intro" variants={fadeUpVariants}>
            I build modern, responsive full-stack web applications using React, Node.js,
            Express, and MongoDB — focused on clean code, clear interfaces, and practical
            solutions.
          </motion.p>

          <motion.div className="hero-actions" variants={fadeUpVariants}>
            <Link to="/#work" className="pill-btn pill-btn-primary">
              <span>Explore My Work</span>
              <ArrowDownRight size={17} />
            </Link>

            <Link to="/#contact" className="pill-btn pill-btn-secondary">
              <span>Let&apos;s Connect</span>
              <ArrowUpRight size={17} />
            </Link>
          </motion.div>
        </motion.div>

        {/* Bottom hero bar with scroll hint */}
        <motion.div
          className="hero-bottom"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.8 }}
        >
          <Link to="/#about" className="hero-scroll-hint">
            <span className="scroll-line" aria-hidden="true" />
            SCROLL TO EXPLORE
          </Link>
          <span>MERN STACK &middot; MODERN WEB APPS</span>
        </motion.div>
      </div>

      {/* Smooth moving horizontal marquee strip */}
      <div className="hero-marquee" aria-label="Core technologies marquee">
        <motion.div
          className="hero-marquee-track"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
        >
          {[...marqueeItems, ...marqueeItems].map((item, idx) => (
            <span key={`${item}-${idx}`} className="hero-marquee-item">
              <span>{item}</span>
              <i className="marquee-dot" aria-hidden="true" />
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
