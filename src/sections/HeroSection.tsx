import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { profileConfig } from '../data/profile';
import { useTypingEffect } from '../hooks/useTypingEffect';

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const { displayText } = useTypingEffect({
    phrases: profileConfig.typingRoles,
  });

  return (
    <section
      id="hero"
      className="relative flex min-h-[calc(100vh-4.5rem)] items-center py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Column: Introduction */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="lg:col-span-7"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 font-mono text-xs text-emerald-300">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span>{profileConfig.terminalBanner.statusLabel}</span>
          </div>

          <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">
            {profileConfig.heroName}
          </h1>

          <p className="mt-3 font-display text-lg font-medium text-cyan-300 sm:text-2xl">
            {profileConfig.professionalTitle}
          </p>

          {/* Animated Typing Role */}
          <div
            className="mt-4 flex min-h-[2rem] items-center gap-2 font-mono text-sm text-emerald-300 sm:text-base"
            aria-live="polite"
          >
            <span className="text-slate-500" aria-hidden="true">
              &gt;_
            </span>
            <span>{displayText}</span>
            <span
              className="inline-block h-4 w-2 animate-pulse rounded-xs bg-cyan-400"
              aria-hidden="true"
            />
          </div>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {profileConfig.heroIntro}
          </p>

          {/* Primary Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href={profileConfig.assets.resumeUrl}
              download={profileConfig.assets.resumeFileName}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-emerald-400 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/25 hover:-translate-y-0.5 hover:shadow-[0_0_26px_-4px_rgba(56,189,248,0.55)] hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Resume</span>
            </a>

            <a
              href="#terminal"
              className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/35 bg-slate-900/80 px-5 py-3 text-sm font-semibold text-cyan-200 hover:-translate-y-0.5 hover:border-cyan-400/75 hover:bg-cyan-500/15 hover:shadow-[0_0_22px_-5px_rgba(56,189,248,0.4)] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <span>Open Security Terminal</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/60 px-5 py-3 text-sm font-semibold text-slate-200 hover:-translate-y-0.5 hover:border-emerald-400/60 hover:bg-emerald-500/10 hover:text-emerald-200 hover:shadow-[0_0_22px_-5px_rgba(16,185,129,0.35)] focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <span>Contact Me</span>
            </a>
          </div>

          {/* Social Links */}
          <div className="mt-8 flex items-center gap-3">
            <span className="font-mono text-xs uppercase tracking-wider text-slate-500">
              Connect:
            </span>
            <a
              href={profileConfig.socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Gokulan V on GitHub"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/80 text-slate-300 hover:-translate-y-0.5 hover:border-cyan-400/60 hover:bg-cyan-500/10 hover:text-cyan-300 hover:shadow-[0_0_18px_-4px_rgba(56,189,248,0.45)] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={profileConfig.socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Gokulan V on LinkedIn"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/80 text-slate-300 hover:-translate-y-0.5 hover:border-cyan-400/60 hover:bg-cyan-500/10 hover:text-cyan-300 hover:shadow-[0_0_18px_-4px_rgba(56,189,248,0.45)] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={profileConfig.socialLinks.email}
              aria-label="Email Gokulan V"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/80 text-slate-300 hover:-translate-y-0.5 hover:border-emerald-400/60 hover:bg-emerald-500/10 hover:text-emerald-300 hover:shadow-[0_0_18px_-4px_rgba(16,185,129,0.45)] focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </motion.div>

        {/* Right Column: Profile Visual + Security Terminal Preview */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
          className="space-y-5 lg:col-span-5"
        >
          {/* Profile Photo Frame */}
          <div className="soc-glass relative overflow-hidden rounded-2xl p-3">
            <div className="relative overflow-hidden rounded-xl border border-slate-800/90 bg-[#070c17]">
              <img
                src={profileConfig.assets.profileImage}
                alt={profileConfig.assets.profileImageAlt}
                className="aspect-[4/3] w-full object-cover object-[50%_20%]"
              />
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#05070b]/90 via-[#05070b]/40 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between">
                <span className="font-mono text-[11px] font-medium text-slate-200">
                  {profileConfig.fullName}
                </span>
                <span className="font-mono text-[10px] text-emerald-300">
                  {profileConfig.education.shortLocation}
                </span>
              </div>
              <div className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-cyan-500/35 bg-[#05070b]/85 px-2.5 py-1 font-mono text-[10px] text-cyan-300 backdrop-blur">
                <ShieldCheck className="h-3 w-3 text-emerald-400" aria-hidden="true" />
                <span>{profileConfig.education.academicYear} CSE</span>
              </div>
            </div>
          </div>

          {/* Realistic Security-Themed Terminal Snippet */}
          <div className="soc-glass terminal-scanlines overflow-hidden rounded-2xl border border-slate-800/90">
            <div className="flex items-center justify-between border-b border-slate-800/80 bg-[#080d18] px-4 py-2.5">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" aria-hidden="true" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" aria-hidden="true" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" aria-hidden="true" />
                <span className="ml-2 flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
                  <Terminal className="h-3 w-3 text-cyan-400" aria-hidden="true" />
                  <span>soc-telemetry.sh</span>
                </span>
              </div>
              <span className="font-mono text-[10px] text-emerald-400">READ-ONLY</span>
            </div>

            <div className="space-y-1.5 p-4 font-mono text-xs leading-relaxed">
              <div>
                <span className="text-emerald-400">
                  {profileConfig.terminalBanner.user}@{profileConfig.terminalBanner.host}
                </span>
                <span className="text-slate-500">:~$ </span>
                <span className="text-cyan-200">cat operator.profile</span>
              </div>
              <p className="text-slate-300">
                <span className="text-cyan-400">name:</span> {profileConfig.fullName}
              </p>
              <p className="text-slate-300">
                <span className="text-cyan-400">institution:</span> {profileConfig.education.college}
              </p>
              <p className="text-slate-300">
                <span className="text-cyan-400">focus:</span> Ethical Hacking · Web &amp; Network Defense
              </p>
              <p className="text-emerald-300">
                <span className="text-cyan-400">status:</span> Open to Cybersecurity Internships
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
