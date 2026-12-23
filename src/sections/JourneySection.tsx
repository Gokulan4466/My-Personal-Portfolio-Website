import { motion, useReducedMotion } from 'framer-motion';
import { Check, Sparkles } from 'lucide-react';
import { DynamicIcon } from '../components/DynamicIcon';
import { SectionHeader } from '../components/SectionHeader';
import { journeyData } from '../data/journey';

export function JourneySection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="journey" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="03 // Learning & Trajectory"
          title="Cybersecurity Learning Journey"
          subtitle="A chronological overview of academic engineering, security tool exploration, hands-on practice, and long-term cybersecurity goals."
        />

        <div className="relative pl-6 sm:pl-10">
          {/* Glowing Vertical Rail */}
          <div
            className="absolute bottom-2 left-2.5 top-2 w-0.5 rounded-full bg-gradient-to-b from-cyan-400 via-emerald-400/70 to-slate-800 sm:left-4"
            aria-hidden="true"
          />

          <div className="space-y-8">
            {journeyData.map((milestone, index) => {
              const isTarget = milestone.status === 'target';
              return (
                <motion.article
                  key={milestone.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, x: -14 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: Math.min(index * 0.04, 0.25) }}
                  className="relative"
                >
                  {/* Timeline Node */}
                  <div
                    className={`absolute -left-6 top-6 flex h-7 w-7 items-center justify-center rounded-full border shadow-md sm:-left-10 sm:h-8 sm:w-8 ${
                      isTarget
                        ? 'border-emerald-400 bg-emerald-950 text-emerald-300 shadow-emerald-500/25'
                        : 'border-cyan-400/70 bg-[#081222] text-cyan-300 shadow-cyan-500/20'
                    }`}
                    aria-hidden="true"
                  >
                    <DynamicIcon name={milestone.iconName} className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  </div>

                  {/* Card */}
                  <div className="soc-glass soc-glass-hover ml-3 rounded-2xl p-6 sm:ml-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-cyan-300">
                          {milestone.sectionTag}
                        </span>
                        <span className="font-mono text-xs text-slate-400">
                          {milestone.organizationOrContext}
                        </span>
                      </div>

                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] ${
                          isTarget
                            ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-300'
                            : 'border-slate-700 bg-slate-900/90 text-slate-300'
                        }`}
                      >
                        {isTarget && <Sparkles className="h-3 w-3" aria-hidden="true" />}
                        <span>{milestone.timeframe}</span>
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-lg font-bold text-white sm:text-xl">
                      {milestone.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      {milestone.description}
                    </p>

                    <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                      {milestone.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-2 rounded-xl border border-slate-800/70 bg-[#070d18]/80 px-3 py-2 text-xs text-slate-300"
                        >
                          <Check
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400"
                            aria-hidden="true"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
