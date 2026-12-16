import { useEffect, useMemo } from 'react';
import { MotionConfig } from 'framer-motion';
import Lenis from 'lenis';
import FloatingShapes from './components/FloatingShapes';
import MouseGlow from './components/MouseGlow';
import ScrollProgress from './components/ScrollProgress';
import { portfolioData } from './data/portfolio';
import { useActiveSection } from './hooks/useActiveSection';
import { useReducedMotionSafe } from './hooks/useReducedMotionSafe';
import About from './sections/About';
import Contact from './sections/Contact';
import Experience from './sections/Experience';
import Footer from './sections/Footer';
import Hero from './sections/Hero';
import Navbar from './sections/Navbar';
import Projects from './sections/Projects';
import Services from './sections/Services';
import Skills from './sections/Skills';

export default function App() {
  const prefersReduced = useReducedMotionSafe();
  const sectionIds = useMemo(
    () => portfolioData.navLinks.map((link) => link.id),
    [],
  );
  const activeSection = useActiveSection(sectionIds);

  useEffect(() => {
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    let rafId = 0;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    const handleAnchorClick = (event) => {
      const anchor = event.target.closest('a[href^="#"]');
      if (!anchor) return;
      const hash = anchor.getAttribute('href');
      if (!hash || hash === '#') return;
      const targetEl = document.querySelector(hash);
      if (!targetEl) return;

      event.preventDefault();
      lenis.scrollTo(targetEl, { offset: -72 });
      window.history.replaceState(null, '', hash);
    };

    document.addEventListener('click', handleAnchorClick);

    return () => {
      document.removeEventListener('click', handleAnchorClick);
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [prefersReduced]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#0B0D11] bg-obsidian-grid text-[#F8FAFC]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <ScrollProgress />
        <MouseGlow />
        <FloatingShapes />

        <div className="relative z-10">
          <Navbar activeSection={activeSection} />

          <main id="main-content">
            <Hero />
            <About />
            <Skills />
            <Experience />
            <Projects />
            <Services />
            <Contact />
          </main>

          <Footer />
        </div>
      </div>
    </MotionConfig>
  );
}
