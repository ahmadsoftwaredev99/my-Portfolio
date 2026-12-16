import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe';

export default function Navbar({ activeSection }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const prefersReduced = useReducedMotionSafe();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 border-b border-white/[0.08] backdrop-blur-md transition-all duration-300 ${
        scrolled
          ? 'bg-[#0B0D11]/85 shadow-red-soft'
          : 'bg-[#0B0D11]/80'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8"
      >
        {/* Logo */}
        <a
          href="#home"
          className="group inline-flex items-baseline font-display text-2xl font-extrabold tracking-tight text-[#F8FAFC]"
        >
          <span>{portfolioData.brand.name}</span>
          <span
            className="ml-0.5 inline-block h-2 w-2 rounded-full bg-[#EB3B4E] transition-transform duration-200 group-hover:scale-125"
            aria-hidden="true"
          />
        </a>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-1 md:flex">
          {portfolioData.navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? 'text-white'
                      : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={
                        prefersReduced
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 360, damping: 30 }
                      }
                      className="absolute inset-0 -z-10 rounded-full bg-[#EB3B4E] shadow-red-soft"
                    />
                  )}
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Desktop CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden items-center gap-1.5 rounded-full bg-[#EB3B4E] px-5 py-2.5 text-sm font-semibold text-white shadow-red-soft transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#F25C54] hover:shadow-red-glow sm:inline-flex"
          >
            <span>Hire Me</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] bg-[#141820] text-[#F8FAFC] transition-colors hover:border-[#EB3B4E]/45 hover:bg-[#1B202B] md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Animated Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
            className="overflow-hidden border-t border-white/[0.08] bg-[#141820]/95 backdrop-blur-md md:hidden"
          >
            <div className="mx-auto max-w-6xl space-y-1 px-4 py-4 sm:px-6">
              {portfolioData.navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={handleLinkClick}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#EB3B4E]/15 font-semibold text-[#F8FAFC]'
                        : 'text-[#94A3B8] hover:bg-white/[0.05] hover:text-[#F8FAFC]'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span
                        className="h-2 w-2 rounded-full bg-[#EB3B4E]"
                        aria-hidden="true"
                      />
                    )}
                  </a>
                );
              })}

              <div className="pt-2">
                <a
                  href="#contact"
                  onClick={handleLinkClick}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#EB3B4E] px-5 py-3 text-sm font-semibold text-white shadow-red-soft hover:bg-[#F25C54]"
                >
                  <span>Hire Me</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
