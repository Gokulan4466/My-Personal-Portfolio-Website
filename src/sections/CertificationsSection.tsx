import { motion, useReducedMotion } from 'framer-motion';
import { Info } from 'lucide-react';
import { DynamicIcon } from '../components/DynamicIcon';
import { SectionHeader } from '../components/SectionHeader';
import { certificationsData } from '../data/certifications';

export function CertificationsSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="certifications" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="04 // Credentials &amp; Growth"
          title="Certifications, Courses &amp; Achievements"
          subtitle="Verified academic foundation alongside structured placeholders ready for future certifications, hackathons, and technical workshops."
        />

        <div className="mb-8 flex items-start gap-3 rounded-2xl border border-sky-400/20 bg-sky-500/5 px-4 py-3.5 text-sm text-slate-300">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-sky-300" aria-hidden="true" />
          <p>
            This section displays only verified background entries and clearly labeled editable
            slots in{' '}
            <code className="rounded bg-slate-900 px-1.5 py-0.5 font-mono text-xs text-sky-300">
              src/data/certifications.ts
            </code>
            . Add completed course certificates, credential URLs, or hackathon outcomes as you
            earn them.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {certificationsData.map((entry, idx) => (
            <motion.article
              key={entry.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="soc-glass soc-glass-hover flex flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <div className="mb-4 flex items-center justify-between gap-2">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-400/25 bg-[#071020] text-sky-300">
                    <DynamicIcon name={entry.iconName} className="h-5 w-5" />
                  </span>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium ${
                      entry.isEditablePlaceholder
                        ? 'border-amber-400/35 bg-amber-500/10 text-amber-200'
                        : 'border-sky-400/35 bg-sky-500/10 text-sky-200'
                    }`}
                  >
                    {entry.status}
                  </span>
                </div>

                <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  {entry.kind}
                </span>
                <h3 className="mt-1 font-display text-lg font-bold text-white">
                  {entry.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-sky-300">{entry.issuer}</p>
                <p className="mt-3 text-xs leading-relaxed text-slate-300 sm:text-sm">
                  {entry.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
