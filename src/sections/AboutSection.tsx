import { motion, useReducedMotion } from 'framer-motion';
import {
  Building2,
  Calendar,
  Cpu,
  GraduationCap,
  MapPin,
  Shield,
  User,
} from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { profileConfig } from '../data/profile';

export function AboutSection() {
  const prefersReducedMotion = useReducedMotion();

  const dossierFields = [
    { label: 'Name', value: profileConfig.fullName, icon: User },
    { label: 'Degree', value: profileConfig.education.shortDegree, icon: GraduationCap },
    { label: 'College', value: profileConfig.education.college, icon: Building2 },
    { label: 'Academic Year', value: profileConfig.education.academicYear, icon: Calendar },
    { label: 'Location', value: profileConfig.education.shortLocation, icon: MapPin },
    { label: 'Domain', value: profileConfig.education.domain, icon: Shield },
  ];

  const focusPillars = [
    {
      title: 'Ethical Hacking & Enumeration',
      detail: 'Practicing structured reconnaissance and vulnerability discovery in safe lab environments.',
    },
    {
      title: 'Web & Network Defense',
      detail: 'Exploring OWASP Top 10 risks, HTTP traffic analysis, and network security fundamentals.',
    },
    {
      title: 'Applied Builder Mindset',
      detail: 'Combining Python, JavaScript, and React engineering with hands-on security tooling.',
    },
  ];

  return (
    <section id="about" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="01 // Operator Profile"
          title={profileConfig.aboutHeading}
          subtitle="Academic grounding in Computer Science paired with focused hands-on learning in offensive and defensive security."
        />

        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Narrative Bio & Focus Pillars */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="space-y-6 lg:col-span-7"
          >
            <div className="soc-glass rounded-2xl p-6 sm:p-8">
              <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
                {profileConfig.aboutContent}
              </p>

              <div className="mt-7 grid gap-4 sm:grid-cols-3">
                {focusPillars.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="rounded-xl border border-slate-800/90 bg-[#080e1a]/90 p-4"
                  >
                    <h3 className="font-display text-sm font-semibold text-cyan-300">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                      {pillar.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Dedicated Profile Information Card */}
          <motion.aside
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            aria-label="Academic and domain profile summary"
            className="soc-glass rounded-2xl p-6 sm:p-7 lg:col-span-5"
          >
            <div className="mb-5 flex items-center justify-between border-b border-slate-800/80 pb-4">
              <div className="flex items-center gap-2.5">
                <Cpu className="h-5 w-5 text-emerald-400" aria-hidden="true" />
                <h3 className="font-display text-lg font-semibold text-white">
                  Profile Dossier
                </h3>
              </div>
              <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
                VERIFIED_INFO
              </span>
            </div>

            <dl className="space-y-3.5">
              {dossierFields.map(({ label, value, icon: Icon }) => (
                <div
                  key={label}
                  className="flex items-start justify-between gap-4 rounded-xl border border-slate-800/60 bg-[#070c16]/80 px-4 py-3"
                >
                  <dt className="flex items-center gap-2.5 text-xs font-medium uppercase tracking-wider text-slate-400">
                    <Icon className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                    <span>{label}</span>
                  </dt>
                  <dd className="text-right text-sm font-medium text-slate-100">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
