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
          ? 'border-b border-cyan-500/15 bg-[#040812]/88 backdrop-blur-xl shadow-lg shadow-black/40'
          : 'border-b border-transparent bg-[#040812]/60 backdrop-blur-md'
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-cyan-500 focus:px-4 focus:py-2 focus:font-semibold focus:text-slate-950"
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
          className="group flex items-center gap-2.5 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-500/35 bg-slate-900/90 text-cyan-300 transition group-hover:border-emerald-400/60 group-hover:text-emerald-300">
            <ShieldCheck className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="flex flex-col">
            <span className="font-display text-sm font-bold tracking-wider text-slate-100 sm:text-base">
              {profileConfig.heroName}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-widest text-emerald-400/90">
              SEC // PORTFOLIO
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <div className="hidden items-center gap-1 rounded-2xl border border-slate-800/70 bg-slate-950/50 p-1 backdrop-blur-md lg:flex">
          {navigationItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => handleLinkClick(item.id, item.href)}
                className={`relative rounded-xl px-4 py-1.5 text-sm font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                  isActive
                    ? 'text-cyan-200'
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
                    className="absolute inset-0 rounded-xl border border-cyan-400/35 bg-gradient-to-r from-cyan-500/18 to-emerald-500/14 shadow-[0_0_20px_-4px_rgba(34,211,238,0.38)]"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </a>
            );
          })}
        </div>

        {/* Desktop CTA & Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href={profileConfig.assets.resumeUrl}
            download={profileConfig.assets.resumeFileName}
            className="hidden items-center gap-2 rounded-xl border border-emerald-400/40 bg-emerald-500/12 px-4 py-2 font-mono text-xs font-semibold text-emerald-300 hover:-translate-y-0.5 hover:border-emerald-400/80 hover:bg-emerald-500/20 hover:shadow-[0_0_20px_-4px_rgba(16,185,129,0.45)] focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 sm:inline-flex"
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
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/80 text-slate-200 transition hover:border-cyan-500/40 hover:text-cyan-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 lg:hidden"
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
            className="overflow-hidden border-t border-cyan-500/15 bg-[#050b18]/95 backdrop-blur-xl lg:hidden"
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
                        ? 'border border-cyan-400/40 bg-gradient-to-r from-cyan-500/18 to-emerald-500/12 text-cyan-200 shadow-[0_0_18px_-4px_rgba(56,189,248,0.35)]'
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
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-4 py-2.5 font-mono text-xs font-semibold text-emerald-300"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
