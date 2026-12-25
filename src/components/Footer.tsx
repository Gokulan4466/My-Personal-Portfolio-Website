import { Github, Linkedin, Mail, MapPin, ShieldCheck } from 'lucide-react';
import { navigationItems } from '../data/navigation';
import { profileConfig } from '../data/profile';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-slate-800/80 bg-[#050a14]/95">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Identity */}
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-sky-400/30 bg-slate-900 text-sky-300">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="font-display text-base font-bold tracking-wide text-slate-100">
                {profileConfig.fullName}
              </span>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-slate-400">
              {profileConfig.professionalTitle}. Focused on vulnerability assessment, security
              analysis, and secure system development.
            </p>
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <MapPin className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
              <span>{profileConfig.contact.location}</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-3 font-mono text-xs font-semibold uppercase tracking-widest text-slate-300">
              Navigation
            </h3>
            <ul className="grid grid-cols-2 gap-2 text-sm">
              {navigationItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="text-slate-400 transition hover:text-sky-300 focus:outline-none focus-visible:text-sky-300"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#terminal"
                  className="text-slate-400 transition hover:text-sky-300 focus:outline-none focus-visible:text-sky-300"
                >
                  CLI Explorer
                </a>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="mb-3 font-mono text-xs font-semibold uppercase tracking-widest text-slate-300">
              Connect
            </h3>
            <div className="flex items-center gap-3">
              <a
                href={profileConfig.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/80 text-slate-300 transition hover:border-sky-400/50 hover:text-sky-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={profileConfig.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/80 text-slate-300 transition hover:border-sky-400/50 hover:text-sky-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={profileConfig.socialLinks.email}
                aria-label="Send email to Gokulan V"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/80 text-slate-300 transition hover:border-blue-400/50 hover:text-blue-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
            <p className="mt-4 font-mono text-xs text-slate-500">
              {profileConfig.education.college} · {profileConfig.education.academicYear} CSE
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-800/70 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>
            &copy; {year} {profileConfig.fullName}. All rights reserved.
          </p>
          <p className="font-mono text-[11px] text-slate-500">
            React · TypeScript · Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
