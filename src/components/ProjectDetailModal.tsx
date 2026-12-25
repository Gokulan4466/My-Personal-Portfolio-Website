import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  CheckCircle2,
  Clock,
  Cpu,
  Github,
  Layers,
  ShieldAlert,
  X,
} from 'lucide-react';
import type { ProjectEntry } from '../data/projects';

interface ProjectDetailModalProps {
  project: ProjectEntry | null;
  onClose: () => void;
}

export function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#030712]/80 p-4 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={onClose}
        >
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="soc-glass relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-sky-400/25 p-6 shadow-2xl sm:p-8"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-slate-800/90 pb-5">
              <div>
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-sky-400/35 bg-sky-500/10 px-3 py-0.5 font-mono text-[11px] font-medium text-sky-300">
                    {project.category}
                  </span>
                  <span className="rounded-full border border-blue-400/30 bg-blue-500/10 px-3 py-0.5 font-mono text-[11px] text-blue-200">
                    {project.implementationStatus}
                  </span>
                </div>
                <h3
                  id="project-modal-title"
                  className="font-display text-2xl font-bold text-white sm:text-3xl"
                >
                  {project.title}
                </h3>
                <p className="mt-1 text-sm text-sky-300 sm:text-base">{project.subtitle}</p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/90 text-slate-300 hover:border-sky-400/50 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Architecture / Preview Image */}
            <div className="mt-6 overflow-hidden rounded-xl border border-slate-800 bg-[#060d1a]">
              <img
                src={project.screenshot}
                alt={project.screenshotAlt}
                className="w-full object-cover"
              />
            </div>

            {/* Overview, Problem, Solution */}
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-slate-800/80 bg-[#070f1d]/90 p-5 md:col-span-2">
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-sky-300">
                  Project Overview
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{project.overview}</p>
              </div>

              <div className="rounded-xl border border-slate-800/80 bg-[#070f1d]/90 p-5">
                <h4 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-amber-300">
                  <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Problem Statement</span>
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {project.problemStatement}
                </p>
              </div>

              <div className="rounded-xl border border-slate-800/80 bg-[#070f1d]/90 p-5">
                <h4 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-sky-300">
                  <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Solution Approach</span>
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{project.solution}</p>
              </div>
            </div>

            {/* Completed vs Planned / Experimental Features */}
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/5 p-5">
                <h4 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-300">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  <span>Completed / Core Capabilities</span>
                </h4>
                <ul className="mt-3 space-y-2">
                  {project.completedFeatures.map((feat) => (
                    <li key={feat} className="flex items-start gap-2 text-xs leading-relaxed text-slate-200 sm:text-sm">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-amber-500/25 bg-amber-500/5 p-5">
                <h4 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-amber-300">
                  <Clock className="h-4 w-4" aria-hidden="true" />
                  <span>Planned / Experimental Modules</span>
                </h4>
                <ul className="mt-3 space-y-2">
                  {project.plannedOrExperimentalFeatures.map((feat) => (
                    <li key={feat} className="flex items-start gap-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Technical Architecture */}
            {project.architecture && project.architecture.length > 0 && (
              <div className="mt-6 rounded-xl border border-slate-800/80 bg-[#070f1d]/90 p-5">
                <h4 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-sky-300">
                  <Layers className="h-4 w-4" aria-hidden="true" />
                  <span>Technical Architecture</span>
                </h4>
                <div className="mt-3 grid gap-3 sm:grid-cols-3">
                  {project.architecture.map((item) => (
                    <div
                      key={item.layer}
                      className="rounded-xl border border-slate-800 bg-[#091326] p-3.5"
                    >
                      <p className="font-mono text-[11px] font-semibold text-sky-300">
                        {item.layer}
                      </p>
                      <p className="mt-1 font-mono text-[11px] text-blue-200">{item.components}</p>
                      <p className="mt-2 text-xs leading-relaxed text-slate-400">{item.purpose}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Contribution & Learning Outcomes */}
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-slate-800/80 bg-[#070f1d]/90 p-5">
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-sky-300">
                  My Contribution
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {project.myContribution}
                </p>
              </div>

              <div className="rounded-xl border border-slate-800/80 bg-[#070f1d]/90 p-5">
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-sky-300">
                  Key Learning Outcomes
                </h4>
                <ul className="mt-2 space-y-1.5">
                  {project.keyLearningOutcomes.map((outcome) => (
                    <li key={outcome} className="flex items-start gap-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80 pt-5">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 font-mono text-xs font-medium text-slate-200 hover:border-sky-400/60 hover:text-sky-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>{project.githubLabel}</span>
              </a>

              <button
                type="button"
                onClick={onClose}
                className="rounded-xl bg-sky-500 px-5 py-2.5 text-xs font-semibold text-slate-950 hover:bg-sky-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
              >
                Close Documentation
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
