import { motion } from 'framer-motion';

/*
  HeroVisual Component
  --------------------
  This component is intentionally separated from Hero.jsx.
  Right now it displays an abstract orbital visual instead of a profile photo.
  Later, when your photo is ready, pass `photoSrc="/images/your-photo.jpg"`
  or replace the abstract JSX below with an <img> tag.
*/

function HeroVisual({ photoSrc = '', photoAlt = 'Aditya Tilekar' }) {
  if (photoSrc) {
    return (
      <motion.div
        className="hero-photo-frame"
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <img src={photoSrc} alt={photoAlt} className="hero-photo" />
        <span className="hero-photo-corner" aria-hidden="true" />
      </motion.div>
    );
  }

  return (
    <div className="hero-abstract" aria-hidden="true">
      {/* Ambient copper radial aura */}
      <div className="hero-aura" />

      {/* Rotating concentric orbital rings */}
      <motion.div
        className="hero-orbit hero-orbit-outer"
        animate={{ rotate: 360 }}
        transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
      >
        <span className="orbit-node orbit-node-top" />
      </motion.div>

      <motion.div
        className="hero-orbit hero-orbit-mid"
        animate={{ rotate: -360 }}
        transition={{ duration: 34, repeat: Infinity, ease: 'linear' }}
      >
        <span className="orbit-node orbit-node-side" />
      </motion.div>

      <motion.div
        className="hero-orbit hero-orbit-inner"
        animate={{ scale: [1, 1.04, 1], opacity: [0.55, 0.9, 0.55] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Subtle architectural scanline crosshairs */}
      <div className="hero-crosshair-h" />
      <div className="hero-crosshair-v" />

      {/* Core geometric emblem */}
      <motion.div
        className="hero-core-emblem"
        initial={{ opacity: 0, scale: 0.88 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="hero-core-ring" />
        <div className="hero-core-ring-dashed" />
        <span className="hero-core-monogram">AT</span>
      </motion.div>

      {/* Coordinate label anchored to visual */}
      <div className="hero-visual-tag">
        <span className="coordinate-line" />
        <span>
          SYSTEM // MERN
          <small>FULL STACK ARCHITECTURE</small>
        </span>
      </div>
    </div>
  );
}

export default HeroVisual;
