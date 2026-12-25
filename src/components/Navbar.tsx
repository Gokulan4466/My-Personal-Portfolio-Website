import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Download, Menu, ShieldCheck, X } from 'lucide-react';
import { navigationItems } from '../data/navigation';
import { profileConfig } from '../data/profile';
import { useActiveSection } from '../hooks/useActiveSection';

interface NavbarProps {
  onNavigateHome?: () => void;
}

export function Navbar({ onNavigateHome }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const { activeSection, setActiveSectionManually } = useActiveSection(
    navigationItems.map((item) => item.id),
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleLinkClick = (id: string, href: string) => {
    setMobileOpen(false);
    setActiveSectionManually(id);
    if (onNavigateHome) {
      onNavigateHome();
      window.setTimeout(() => {
        const target = document.querySelector(href);
        target?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      }, 40);
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? 'border-b border-slate-800/80 bg-[#060b16]/90 backdrop-blur-xl shadow-lg shadow-black/35'
          : 'border-b border-transparent bg-[#060b16]/65 backdrop-blur-md'
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-sky-500 focus:px-4 focus:py-2 focus:font-semibold focus:text-slate-950"
      >
        Skip to main content
      </a>

      <nav
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8"
        aria-label="Primary navigation"
      >
        {/* Brand */}
        <a
          href="#hero"
          onClick={() => handleLinkClick('hero', '#hero')}
          className="group flex items-center gap-2.5 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-sky-400/35 bg-slate-900/90 text-sky-300 transition group-hover:border-sky-400/70">
            <ShieldCheck className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="flex flex-col">
            <span className="font-display text-sm font-bold tracking-wide text-slate-100 sm:text-base">
              {profileConfig.heroName}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-widest text-sky-400/90">
              Cybersecurity Portfolio
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <div className="hidden items-center gap-1 rounded-2xl border border-slate-800/80 bg-[#070f1d]/75 p-1 backdrop-blur-md lg:flex">
          {navigationItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => handleLinkClick(item.id, item.href)}
                className={`relative rounded-xl px-3.5 py-1.5 text-sm font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                  isActive
                    ? 'text-sky-200'
                    : 'text-slate-300 hover:bg-slate-800/50 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-bubble"
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 420, damping: 32 }
                    }
                    className="absolute inset-0 rounded-xl border border-sky-400/35 bg-sky-500/15"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </a>
            );
          })}
        </div>

        {/* Desktop Resume CTA & Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href={profileConfig.assets.resumeUrl}
            download={profileConfig.assets.resumeFileName}
            title={profileConfig.assets.resumePlaceholderNote}
            className="hidden items-center gap-2 rounded-xl border border-sky-400/35 bg-sky-500/10 px-4 py-2 font-mono text-xs font-semibold text-sky-200 hover:-translate-y-0.5 hover:border-sky-400/70 hover:bg-sky-500/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/80 text-slate-200 transition hover:border-sky-400/50 hover:text-sky-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-slate-800/80 bg-[#060b16]/95 backdrop-blur-xl lg:hidden"
          >
            <div className="space-y-1 px-4 py-4">
              {navigationItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={() => handleLinkClick(item.id, item.href)}
                    className={`flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                      isActive
                        ? 'border border-sky-400/40 bg-sky-500/15 text-sky-200'
                        : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-[11px] text-slate-500">#{item.id}</span>
                  </a>
                );
              })}

              <div className="pt-2">
                <a
                  href={profileConfig.assets.resumeUrl}
                  download={profileConfig.assets.resumeFileName}
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-sky-400/35 bg-sky-500/15 px-4 py-2.5 font-mono text-xs font-semibold text-sky-200"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download My Resume</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
