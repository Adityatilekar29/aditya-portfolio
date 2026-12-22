import { Link } from 'react-router-dom';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import './Footer.css';

function Footer() {
  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-top">
          <Link to="/#top" className="footer-brand" onClick={scrollToTop}>
            ADITYA<span>.DEV</span>
          </Link>

          <div className="footer-socials">
            <a
              href="https://github.com/Adityatilekar29"
              target="_blank"
              rel="noreferrer"
            >
              <span>GitHub</span>
              <ArrowUpRight size={14} />
            </a>
            <a
              href="https://www.linkedin.com/in/aditya-tilekar-4328a5393/"
              target="_blank"
              rel="noreferrer"
            >
              <span>LinkedIn</span>
              <ArrowUpRight size={14} />
            </a>
            <Link to="/#work">
              <span>Work</span>
            </Link>
            <Link to="/#contact">
              <span>Contact</span>
            </Link>
          </div>

          <button
            type="button"
            className="footer-back-top"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
          >
            <ArrowUp size={18} />
          </button>
        </div>

        <div className="footer-bottom">
          <span>&copy; {new Date().getFullYear()} ADITYA TILEKAR</span>
          <span>MERN STACK &middot; FULL STACK WEB DEVELOPER</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
