import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useScrollSpy } from '../hooks/useScrollSpy';

export function Navbar({ personal, navLinks }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuButtonRef = useRef(null);
  const drawerRef = useRef(null);

  const sectionIds = useMemo(() => navLinks.map((link) => link.id), [navLinks]);
  const { activeId, inHero } = useScrollSpy(sectionIds);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return undefined;

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);

    // Move focus into the mobile drawer
    const firstLink = drawerRef.current?.querySelector('a');
    firstLink?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const handleMobileClose = () => {
    setMobileOpen(false);
    menuButtonRef.current?.focus();
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? 'border-b border-white/10 bg-[#07070c]/82 backdrop-blur-xl shadow-[0_8px_30px_rgba(0,0,0,0.35)]'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <a href="#hero-heading" className="skip-link visually-hidden">
        Skip to main content
      </a>

      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          className="group flex items-center gap-2.5 rounded-lg py-1 font-display text-base font-bold tracking-tight text-slate-50"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-indigo-400/35 bg-indigo-500/10 text-sm font-bold text-indigo-200 transition-transform duration-200 group-hover:scale-105">
            {personal.initials}
          </span>
          <span>{personal.name}</span>
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden md:block">
          <ul className={`nav-scrollspy flex items-center gap-1 ${inHero ? 'in-hero' : ''}`}>
            {navLinks.map((link) => {
              const isActive = !inHero && activeId === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    aria-current={isActive ? 'true' : 'false'}
                    className={`nav-link relative inline-flex items-center rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-200 hover:text-slate-50 ${
                      isActive ? 'target-current text-slate-50' : 'text-slate-400'
                    }`}
                  >
                    {link.label}
                    <span
                      aria-hidden="true"
                      className={`nav-link-indicator pointer-events-none absolute inset-x-3 bottom-1 h-0.5 origin-center rounded-full bg-gradient-to-r from-blue-400 to-purple-400 transition-all duration-200 ${
                        isActive ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
                      }`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Mobile menu button */}
        <button
          ref={menuButtonRef}
          type="button"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-200 transition-colors hover:border-indigo-400/40 hover:bg-white/[0.06] md:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile navigation overlay & drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={handleMobileClose}
              aria-hidden="true"
              className="fixed inset-0 top-18 z-40 bg-black/65 backdrop-blur-sm md:hidden"
            />
            <motion.div
              key="drawer"
              ref={drawerRef}
              id="mobile-nav-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile menu"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-x-4 top-20 z-50 rounded-2xl border border-white/12 bg-[#0d0e1a]/95 p-4 shadow-2xl backdrop-blur-xl md:hidden"
            >
              <nav aria-label="Mobile">
                <ul className="flex flex-col gap-1">
                  {navLinks.map((link) => {
                    const isActive = !inHero && activeId === link.id;
                    return (
                      <li key={link.id}>
                        <a
                          href={`#${link.id}`}
                          aria-current={isActive ? 'true' : 'false'}
                          onClick={() => setMobileOpen(false)}
                          className={`flex min-h-[48px] items-center justify-between rounded-xl px-4 text-base font-medium transition-colors ${
                            isActive
                              ? 'bg-indigo-500/15 text-slate-50 border border-indigo-400/25'
                              : 'text-slate-300 hover:bg-white/[0.05] hover:text-slate-50 border border-transparent'
                          }`}
                        >
                          <span>{link.label}</span>
                          {isActive && (
                            <span
                              aria-hidden="true"
                              className="h-2 w-2 rounded-full bg-indigo-400"
                            />
                          )}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}

