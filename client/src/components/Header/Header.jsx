import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import './Header.css';

const navItems = [
  { label: 'Work', to: '/#work' },
  { label: 'About', to: '/#about' },
  { label: 'Skills', to: '/#skills' },
];

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  // Smooth top scroll progress bar
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 40);

      // Highlight the navigation link matching the section currently in view
      const sectionIds = ['work', 'about', 'skills', 'contact'];
      let current = '';

      for (const id of sectionIds) {
        const element = document.getElementById(id);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 180 && rect.bottom >= 180) {
            current = `/#${id}`;
          }
        }
      }

      setActiveSection(current);
    }

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Also smooth-scroll if the user clicks a link for the section already in the URL hash
  function handleNavClick(targetId) {
    setMenuOpen(false);
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }

  return (
    <>
      <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden="true" />

      <header className="site-header-wrapper">
        <motion.nav
          className={`site-nav ${scrolled ? 'site-nav-scrolled' : ''}`}
          aria-label="Primary navigation"
          initial={{ y: -24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <Link to="/#top" className="nav-brand" onClick={() => handleNavClick('top')}>
            <span className="nav-brand-mark" aria-hidden="true">
              A/
            </span>
            <span className="nav-brand-text">
              <span className="nav-brand-name">ADITYA.DEV</span>
              <small className="nav-brand-sub">MERN STACK</small>
            </span>
          </Link>

          <div className={`nav-links ${menuOpen ? 'is-open' : ''}`}>
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`nav-link ${activeSection === item.to ? 'is-active' : ''}`}
                onClick={() => handleNavClick(item.to.replace('/#', ''))}
              >
                <span>{item.label}</span>
                <span className="nav-mobile-arrow" aria-hidden="true">
                  →
                </span>
              </Link>
            ))}

            <Link
              to="/#contact"
              className="nav-contact-btn"
              onClick={() => handleNavClick('contact')}
            >
              <span>Contact</span>
              <ArrowUpRight size={15} />
            </Link>
          </div>

          <button
            type="button"
            className="nav-menu-toggle"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span>{menuOpen ? 'CLOSE' : 'MENU'}</span>
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </motion.nav>
      </header>
    </>
  );
}

export default Header;
