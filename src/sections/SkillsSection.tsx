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
  'Core Focus': 'border-sky-400/35 bg-sky-500/10 text-sky-200',
  'Hands-on Lab': 'border-emerald-400/35 bg-emerald-500/10 text-emerald-300',
  Foundational: 'border-indigo-400/35 bg-indigo-500/10 text-indigo-200',
  'Active Stack': 'border-blue-400/35 bg-blue-500/10 text-blue-200',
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
          eyebrow="03 // Technical Skills"
          title="Skills &amp; Security Tooling"
          subtitle="Grouped across programming, operating systems, networking, cybersecurity concepts, security tools, and development—without inflated percentage bars."
        />

        {/* Category Filter Tabs */}
        <div
          className="mb-10 inline-flex flex-wrap gap-1.5 rounded-2xl border border-slate-800/80 bg-[#070f1d]/80 p-1.5 backdrop-blur-md"
          role="tablist"
          aria-label="Filter skills by category"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            onClick={() => setSelectedCategory('all')}
            className={`relative rounded-xl px-4 py-2 font-mono text-xs font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
              selectedCategory === 'all'
                ? 'text-sky-200'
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
                className="absolute inset-0 rounded-xl border border-sky-400/40 bg-sky-500/15"
                aria-hidden="true"
              />
            )}
            <span className="relative z-10">All ({skillsData.length})</span>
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
                className={`relative rounded-xl px-4 py-2 font-mono text-xs font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                  active
                    ? 'text-sky-200'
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
                    className="absolute inset-0 rounded-xl border border-sky-400/40 bg-sky-500/15"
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
        <div className="space-y-10">
          {visibleCategories.map((category) => {
            const categorySkills = skillsData.filter((s) => s.category === category.id);
            return (
              <div key={category.id}>
                <div className="mb-4 flex flex-col justify-between gap-1 border-b border-slate-800/80 pb-3 sm:flex-row sm:items-end">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-white">
                      {category.title}
                    </h3>
                    <p className="text-sm text-slate-400">{category.subtitle}</p>
                  </div>
                  <span className="font-mono text-xs text-slate-500">
                    {categorySkills.length} {categorySkills.length === 1 ? 'skill' : 'skills'}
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
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{ duration: 0.3, delay: Math.min(idx * 0.03, 0.2) }}
                        className={`soc-glass soc-glass-hover flex cursor-pointer flex-col justify-between rounded-2xl p-5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                          isSelected ? '!border-sky-400/65 bg-sky-500/5' : ''
                        }`}
                      >
                        <div className="w-full">
                          <div className="mb-3.5 flex items-start justify-between gap-3">
                            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-400/25 bg-[#071020] text-sky-300">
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
                          <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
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
