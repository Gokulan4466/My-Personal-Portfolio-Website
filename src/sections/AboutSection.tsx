import { motion, useReducedMotion } from 'framer-motion';
import {
  Building2,
  Calendar,
  Compass,
  GraduationCap,
  Layers,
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
    { label: 'Focus Domain', value: profileConfig.education.domain, icon: Shield },
  ];

  const focusPillars = [
    {
      title: 'Vulnerability Assessment',
      detail: 'Practicing structured inspection of web applications, CVEs, and misconfigurations in controlled lab environments.',
    },
    {
      title: 'Security Tooling & Networking',
      detail: 'Applying TCP/IP, DNS, HTTP/HTTPS fundamentals alongside Nmap, Wireshark, Burp Suite, and OWASP ZAP.',
    },
    {
      title: 'Secure System Development',
      detail: 'Engineering React, FastAPI, and PostgreSQL applications such as VulnShield AI with security-first design.',
    },
  ];

  return (
    <section id="about" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="01 // Background & Direction"
          title={profileConfig.aboutHeading}
          subtitle="Combining a Computer Science Engineering foundation with hands-on vulnerability analysis, security labs, and defensive engineering."
        />

        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Narrative Bio & Focus Pillars */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4 }}
            className="space-y-6 lg:col-span-7"
          >
            <div className="soc-glass rounded-2xl p-6 sm:p-8">
              <div className="space-y-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                {profileConfig.aboutParagraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                ))}
              </div>

              {/* Career Objective Callout */}
              <div className="mt-6 rounded-xl border border-sky-400/25 bg-sky-500/5 p-4">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-sky-300">
                  <Compass className="h-4 w-4" aria-hidden="true" />
                  <span>Career Objective</span>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                  {profileConfig.careerObjective}
                </p>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                {focusPillars.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="rounded-xl border border-slate-800/90 bg-[#070f1d]/90 p-4"
                  >
                    <h3 className="font-display text-sm font-semibold text-sky-300">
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

          {/* Academic & Domain Profile Card */}
          <motion.aside
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.06 }}
            aria-label="Academic and domain profile summary"
            className="soc-glass rounded-2xl p-6 sm:p-7 lg:col-span-5"
          >
            <div className="mb-5 flex items-center justify-between border-b border-slate-800/80 pb-4">
              <div className="flex items-center gap-2.5">
                <Layers className="h-5 w-5 text-sky-400" aria-hidden="true" />
                <h3 className="font-display text-lg font-semibold text-white">
                  Academic &amp; Profile Summary
                </h3>
              </div>
              <span className="rounded-full border border-sky-400/30 bg-sky-500/10 px-2.5 py-0.5 font-mono text-[11px] text-sky-200">
                III Year B.E.
              </span>
            </div>

            <dl className="space-y-3">
              {dossierFields.map(({ label, value, icon: Icon }) => (
                <div
                  key={label}
                  className="flex items-start justify-between gap-4 rounded-xl border border-slate-800/70 bg-[#070f1d]/85 px-4 py-3"
                >
                  <dt className="flex items-center gap-2.5 text-xs font-medium uppercase tracking-wider text-slate-400">
                    <Icon className="h-4 w-4 text-sky-400" aria-hidden="true" />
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
