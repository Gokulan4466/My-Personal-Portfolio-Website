import { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { DynamicIcon } from '../components/DynamicIcon';
import { SectionHeader } from '../components/SectionHeader';
import {
  skillCategories,
  skillsData,
  type SkillCategoryId,
  type SkillLevelTag,
} from '../data/skills';

const FOCUS_BADGE_CLASSES: Record<SkillLevelTag, string> = {
  'Core Focus': 'border-emerald-500/35 bg-emerald-500/10 text-emerald-300',
  'Hands-on Practice': 'border-cyan-500/35 bg-cyan-500/10 text-cyan-300',
  Foundational: 'border-indigo-400/35 bg-indigo-500/10 text-indigo-300',
  'Active Stack': 'border-teal-400/35 bg-teal-500/10 text-teal-300',
};

export function SkillsSection() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<'all' | SkillCategoryId>('all');
  const [selectedSkillId, setSelectedSkillId] = useState<string | null>(null);

  const visibleCategories = useMemo(() => {
    if (selectedCategory === 'all') return skillCategories;
    return skillCategories.filter((cat) => cat.id === selectedCategory);
  }, [selectedCategory]);

  return (
    <section id="skills" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="02 // Technical Capabilities"
          title="Cybersecurity & Engineering Matrix"
          subtitle="Structured across security domains, programming languages, security tooling, and web engineering — represented honestly by active focus rather than arbitrary percentages."
        />

        {/* Category Filter Bar */}
        <div
          className="mb-10 inline-flex flex-wrap gap-1.5 rounded-2xl border border-slate-800/80 bg-slate-950/60 p-1.5 backdrop-blur-md"
          role="tablist"
          aria-label="Filter skills by category"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            onClick={() => setSelectedCategory('all')}
            className={`relative rounded-xl px-4 py-2 font-mono text-xs font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
              selectedCategory === 'all'
                ? 'text-cyan-200'
                : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
            }`}
          >
            {selectedCategory === 'all' && (
              <motion.span
                layoutId="skills-tab-bubble"
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { type: 'spring', stiffness: 420, damping: 32 }
                }
                className="absolute inset-0 rounded-xl border border-cyan-400/40 bg-gradient-to-r from-cyan-500/20 to-emerald-500/15 shadow-[0_0_18px_-4px_rgba(34,211,238,0.35)]"
                aria-hidden="true"
              />
            )}
            <span className="relative z-10">All Domains ({skillsData.length})</span>
          </button>

          {skillCategories.map((category) => {
            const count = skillsData.filter((s) => s.category === category.id).length;
            const active = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category.id)}
                className={`relative rounded-xl px-4 py-2 font-mono text-xs font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                  active
                    ? 'text-emerald-200'
                    : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="skills-tab-bubble"
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 420, damping: 32 }
                    }
                    className="absolute inset-0 rounded-xl border border-emerald-400/40 bg-gradient-to-r from-emerald-500/20 to-cyan-500/15 shadow-[0_0_18px_-4px_rgba(16,185,129,0.35)]"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">
                  {category.title} ({count})
                </span>
              </button>
            );
          })}
        </div>

        {/* Category Sections */}
        <div className="space-y-12">
          {visibleCategories.map((category) => {
            const categorySkills = skillsData.filter((s) => s.category === category.id);
            return (
              <div key={category.id}>
                <div className="mb-5 flex flex-col justify-between gap-1 border-b border-slate-800/80 pb-3 sm:flex-row sm:items-end">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-white">
                      {category.title}
                    </h3>
                    <p className="text-sm text-slate-400">{category.subtitle}</p>
                  </div>
                  <span className="font-mono text-xs text-slate-500">
                    {categorySkills.length} modules
                  </span>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {categorySkills.map((skill, idx) => {
                    const isSelected = selectedSkillId === skill.id;
                    return (
                      <motion.button
                        key={skill.id}
                        type="button"
                        onClick={() =>
                          setSelectedSkillId((prev) => (prev === skill.id ? null : skill.id))
                        }
                        aria-pressed={isSelected}
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.24) }}
                        className={`soc-glass soc-glass-hover flex cursor-pointer flex-col justify-between rounded-2xl p-5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                          isSelected
                            ? '!border-cyan-400/70 !shadow-[0_0_28px_-6px_rgba(56,189,248,0.45)]'
                            : ''
                        }`}
                      >
                        <div className="w-full">
                          <div className="mb-4 flex items-start justify-between gap-3">
                            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-500/25 bg-[#081529] text-cyan-300">
                              <DynamicIcon name={skill.iconName} className="h-5 w-5" />
                            </span>
                            <span
                              className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium ${
                                FOCUS_BADGE_CLASSES[skill.focusTag]
                              }`}
                            >
                              {skill.focusTag}
                            </span>
                          </div>

                          <h4 className="font-display text-base font-semibold text-slate-100">
                            {skill.name}
                          </h4>
                          <p className="mt-2 text-xs leading-relaxed text-slate-400">
                            {skill.summary}
                          </p>
                        </div>
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
