import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  ShieldCheck,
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
      className="relative flex min-h-[calc(100vh-4.5rem)] items-center py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Left Column: Professional Identity */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="lg:col-span-7"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-sky-500/10 px-3.5 py-1.5 font-mono text-xs text-sky-300">
            <ShieldCheck className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
            <span>{profileConfig.terminalBanner.statusLabel}</span>
          </div>

          <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            {profileConfig.heroName}
          </h1>

          <p className="mt-3 font-display text-lg font-medium text-sky-300 sm:text-2xl">
            {profileConfig.professionalTitle}
          </p>

          {/* Subtle Focus Indicator */}
          <div
            className="mt-4 flex min-h-[1.75rem] items-center gap-2 font-mono text-sm text-blue-300 sm:text-base"
            aria-live="polite"
          >
            <span className="text-slate-500" aria-hidden="true">
              Focus:
            </span>
            <span>{displayText}</span>
            <span
              className="inline-block h-4 w-0.5 animate-pulse bg-sky-400"
              aria-hidden="true"
            />
          </div>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {profileConfig.heroIntro}
          </p>

          {/* Primary Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#skills"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-400 to-blue-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-blue-500/20 hover:-translate-y-0.5 hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
            >
              <span>Explore Technical Skills</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={profileConfig.assets.resumeUrl}
              download={profileConfig.assets.resumeFileName}
              title={profileConfig.assets.resumePlaceholderNote}
              className="inline-flex items-center gap-2 rounded-xl border border-sky-400/35 bg-slate-900/80 px-5 py-3 text-sm font-semibold text-sky-200 hover:-translate-y-0.5 hover:border-sky-400/70 hover:bg-sky-500/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download My Resume</span>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/60 px-5 py-3 text-sm font-semibold text-slate-200 hover:-translate-y-0.5 hover:border-blue-400/60 hover:bg-blue-500/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <span>Contact Me</span>
            </a>
          </div>

          {profileConfig.assets.resumeIsPlaceholder && (
            <p className="mt-3 font-mono text-[11px] text-slate-400">
              Note: Resume download currently provides an editable template PDF ready for your finalized CV.
            </p>
          )}

          {/* Social Links */}
          <div className="mt-7 flex items-center gap-3">
            <span className="font-mono text-xs uppercase tracking-wider text-slate-500">
              Connect:
            </span>
            <a
              href={profileConfig.socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Gokulan V on GitHub"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/80 text-slate-300 hover:-translate-y-0.5 hover:border-sky-400/60 hover:bg-sky-500/10 hover:text-sky-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={profileConfig.socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Gokulan V on LinkedIn"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/80 text-slate-300 hover:-translate-y-0.5 hover:border-sky-400/60 hover:bg-sky-500/10 hover:text-sky-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={profileConfig.socialLinks.email}
              aria-label="Email Gokulan V"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/80 text-slate-300 hover:-translate-y-0.5 hover:border-blue-400/60 hover:bg-blue-500/10 hover:text-blue-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </motion.div>

        {/* Right Column: Profile Portrait + Recruiter Snapshot */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08, ease: 'easeOut' }}
          className="space-y-4 lg:col-span-5"
        >
          <div className="soc-glass relative overflow-hidden rounded-2xl p-3">
            <div className="relative overflow-hidden rounded-xl border border-slate-800/90 bg-[#070f1d]">
              <img
                src={profileConfig.assets.profileImage}
                alt={profileConfig.assets.profileImageAlt}
                className="aspect-[4/3] w-full object-cover object-[50%_20%]"
              />
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#060b16]/90 via-[#060b16]/45 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between gap-2">
                <span className="font-display text-sm font-semibold text-white">
                  {profileConfig.fullName}
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-[11px] text-sky-300">
                  <MapPin className="h-3 w-3" aria-hidden="true" />
                  <span>{profileConfig.education.shortLocation}</span>
                </span>
              </div>
              <div className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-sky-400/30 bg-[#060b16]/85 px-2.5 py-1 font-mono text-[10px] text-sky-200 backdrop-blur">
                <GraduationCap className="h-3 w-3 text-sky-400" aria-hidden="true" />
                <span>{profileConfig.education.academicYear} B.E. CSE</span>
              </div>
            </div>
          </div>

          {/* Concise Academic & Focus Snapshot */}
          <div className="soc-glass rounded-2xl p-5">
            <div className="mb-3 flex items-center justify-between border-b border-slate-800/80 pb-2.5">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-sky-300">
                Engineering &amp; Security Snapshot
              </span>
              <span className="rounded-full border border-blue-400/30 bg-blue-500/10 px-2 py-0.5 font-mono text-[10px] text-blue-200">
                Aspiring Security Engineer
              </span>
            </div>

            <dl className="grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-xl border border-slate-800/70 bg-[#070f1d]/80 p-3">
                <dt className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  Institution
                </dt>
                <dd className="mt-1 font-medium text-slate-100">
                  {profileConfig.education.college}
                </dd>
              </div>
              <div className="rounded-xl border border-slate-800/70 bg-[#070f1d]/80 p-3">
                <dt className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  Department
                </dt>
                <dd className="mt-1 font-medium text-sky-300">
                  Computer Science Engineering
                </dd>
              </div>
              <div className="col-span-2 rounded-xl border border-slate-800/70 bg-[#070f1d]/80 p-3">
                <dt className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  Core Focus
                </dt>
                <dd className="mt-1 font-medium text-slate-200">
                  Vulnerability Assessment · OWASP Top 10 · Network Security · Secure Development
                </dd>
              </div>
            </dl>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
