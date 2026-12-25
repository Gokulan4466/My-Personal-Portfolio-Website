import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  CheckCircle2,
  Clock,
  Eye,
  Github,
  Layers,
  Shield,
} from 'lucide-react';
import { ProjectDetailModal } from '../components/ProjectDetailModal';
import { SectionHeader } from '../components/SectionHeader';
import { projectsData, type ProjectEntry } from '../data/projects';

export function ProjectsSection() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedProject, setSelectedProject] = useState<ProjectEntry | null>(null);

  const featuredProject = projectsData.find((p) => p.isFeatured);
  const secondaryProjects = projectsData.filter((p) => !p.isFeatured);

  return (
    <section id="projects" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="02 // Security Engineering Portfolio"
          title="Featured Projects &amp; Technical Work"
          subtitle="Applied cybersecurity engineering with transparent implementation status, architecture documentation, and clear separation of completed vs planned capabilities."
        />

        {/* Featured Project Showcase: VULNSHIELD AI */}
        {featuredProject && (
          <motion.article
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45 }}
            className="soc-glass soc-glass-hover mb-10 overflow-hidden rounded-2xl border border-sky-400/25"
          >
            <div className="grid lg:grid-cols-12">
              {/* Visual / Architecture Preview */}
              <div className="relative border-b border-slate-800/80 bg-[#060d1a] lg:col-span-5 lg:border-b-0 lg:border-r">
                <img
                  src={featuredProject.screenshot}
                  alt={featuredProject.screenshotAlt}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/40 bg-[#060b16]/90 px-3 py-1 font-mono text-[11px] font-semibold text-sky-300 backdrop-blur">
                    <Shield className="h-3 w-3" aria-hidden="true" />
                    <span>Featured Project</span>
                  </span>
                </div>
              </div>

              {/* Project Details */}
              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs uppercase tracking-wider text-sky-300">
                      {featuredProject.category}
                    </span>
                    <span className="rounded-full border border-amber-400/35 bg-amber-500/10 px-3 py-0.5 font-mono text-[11px] text-amber-200">
                      {featuredProject.implementationStatus}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                    {featuredProject.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-blue-300 sm:text-base">
                    {featuredProject.subtitle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {featuredProject.overview}
                  </p>

                  {/* Grouped Technology Stack */}
                  {featuredProject.techGroups && (
                    <div className="mt-5 grid gap-3 sm:grid-cols-3">
                      <div className="rounded-xl border border-slate-800/80 bg-[#070f1d]/85 p-3">
                        <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                          Frontend
                        </p>
                        <p className="mt-1 font-mono text-xs text-sky-200">
                          {featuredProject.techGroups.frontend.join(' · ')}
                        </p>
                      </div>
                      <div className="rounded-xl border border-slate-800/80 bg-[#070f1d]/85 p-3">
                        <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                          Backend
                        </p>
                        <p className="mt-1 font-mono text-xs text-sky-200">
                          {featuredProject.techGroups.backend.join(' · ')}
                        </p>
                      </div>
                      <div className="rounded-xl border border-slate-800/80 bg-[#070f1d]/85 p-3">
                        <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                          Data &amp; Infra
                        </p>
                        <p className="mt-1 font-mono text-xs text-sky-200">
                          {featuredProject.techGroups.databaseInfra.join(' · ')}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Honest Feature Summary: Completed vs Planned */}
                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    <div>
                      <h4 className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Core Implemented</span>
                      </h4>
                      <ul className="mt-2 space-y-1.5">
                        {featuredProject.completedFeatures.slice(0, 3).map((item) => (
                          <li key={item} className="text-xs leading-relaxed text-slate-300">
                            • {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-amber-300">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Planned / Experimental</span>
                      </h4>
                      <ul className="mt-2 space-y-1.5">
                        {featuredProject.plannedOrExperimentalFeatures.slice(0, 3).map((item) => (
                          <li key={item} className="text-xs leading-relaxed text-slate-400">
                            • {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-800/80 pt-5">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(featuredProject)}
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-400 to-blue-500 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-blue-500/20 hover:-translate-y-0.5 hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
                  >
                    <Eye className="h-4 w-4" aria-hidden="true" />
                    <span>View Project</span>
                  </button>

                  <a
                    href={featuredProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/90 px-4 py-2.5 font-mono text-xs font-medium text-slate-200 hover:border-sky-400/60 hover:text-sky-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    <span>GitHub</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.article>
        )}

        {/* Secondary / Editable Project Slots */}
        {secondaryProjects.length > 0 && (
          <div className="grid gap-6 md:grid-cols-2">
            {secondaryProjects.map((project) => (
              <motion.article
                key={project.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4 }}
                className="soc-glass soc-glass-hover flex flex-col overflow-hidden rounded-2xl"
              >
                <div className="relative aspect-[16/9] border-b border-slate-800/80 bg-[#060d1a]">
                  <img
                    src={project.screenshot}
                    alt={project.screenshotAlt}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-slate-700 bg-[#060b16]/90 px-2.5 py-1 font-mono text-[10px] text-slate-300">
                    <Layers className="h-3 w-3 text-sky-400" aria-hidden="true" />
                    <span>{project.category}</span>
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <span className="font-mono text-[11px] text-amber-300">
                      {project.implementationStatus}
                    </span>
                    <h3 className="mt-1 font-display text-xl font-bold text-white">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      {project.overview}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-slate-800 bg-slate-900/90 px-2.5 py-1 font-mono text-[11px] text-sky-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-800/80 pt-4">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-2 rounded-xl border border-sky-400/40 bg-sky-500/10 px-4 py-2 font-mono text-xs font-semibold text-sky-200 hover:bg-sky-500/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                    >
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>View Project</span>
                    </button>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-4 py-2 font-mono text-xs text-slate-300 hover:border-sky-400/50 hover:text-sky-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{project.githubLabel}</span>
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>

      <ProjectDetailModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
