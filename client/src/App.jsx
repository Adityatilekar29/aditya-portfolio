import { useEffect } from 'react';
import { Link, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/Header/Header.jsx';
import Hero from './components/Hero/Hero.jsx';
import About from './components/About/About.jsx';
import DevelopmentFocus from './components/DevelopmentFocus/DevelopmentFocus.jsx';
import Projects from './components/Projects/Projects.jsx';
import HowIWork from './components/HowIWork/HowIWork.jsx';
import TechStack from './components/TechStack/TechStack.jsx';
import Journey from './components/Journey/Journey.jsx';
import Contact from './components/Contact/Contact.jsx';
import Footer from './components/Footer/Footer.jsx';

function PortfolioHome() {
  const { hash } = useLocation();

  // Smoothly scroll to the section matching the URL hash (e.g. /#work)
  useEffect(() => {
    if (!hash) {
      return;
    }

    const targetId = hash.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }, [hash]);

  return (
    <>
      <Link to="/#main-content" className="skip-link">
        Skip to content
      </Link>

      <Header />

      <main id="main-content">
        <Hero />
        <About />
        <DevelopmentFocus />
        <Projects />
        <HowIWork />
        <TechStack />
        <Journey />
        <Contact />
      </main>

      <Footer />
    </>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<PortfolioHome />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
