import { ArrowLeft, ShieldAlert, Terminal } from 'lucide-react';
import { profileConfig } from '../data/profile';

interface NotFoundPageProps {
  attemptedPath: string;
  onReturnHome: () => void;
}

export function NotFoundPage({ attemptedPath, onReturnHome }: NotFoundPageProps) {
  return (
    <main
      id="main-content"
      className="relative z-10 flex min-h-[calc(100vh-11rem)] items-center justify-center px-4 py-20"
    >
      <div className="soc-glass w-full max-w-2xl rounded-2xl border border-rose-500/30 p-7 sm:p-10">
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-rose-500/35 bg-rose-500/10 px-3.5 py-1 font-mono text-xs uppercase tracking-widest text-rose-300">
          <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
          <span>HTTP 404 // ACCESS_ENDPOINT_NOT_FOUND</span>
        </div>

        <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
          Route Not Found
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-400">
          The requested path does not exist on {profileConfig.fullName}&apos;s cybersecurity
          portfolio. Return to the main command center to inspect skills, learning journey, and
          contact channels.
        </p>

        {/* Diagnostic Terminal Snippet */}
        <div className="mt-6 overflow-hidden rounded-xl border border-slate-800 bg-[#060a13] p-4 font-mono text-xs">
          <div className="mb-2 flex items-center gap-2 text-slate-500">
            <Terminal className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
            <span>route-diagnostics.log</span>
          </div>
          <p className="text-emerald-400">
            {profileConfig.terminalBanner.user}@{profileConfig.terminalBanner.host}:~${' '}
            <span className="text-cyan-200">resolve --path &quot;{attemptedPath}&quot;</span>
          </p>
          <p className="mt-1 text-rose-400">[404] ERR_ROUTE_UNMAPPED: Resource could not be located.</p>
          <p className="mt-1 text-slate-400">[INFO] Safe fallback route available at &quot;/&quot;.</p>
        </div>

        <div className="mt-7 flex flex-wrap gap-3">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onReturnHome();
            }}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Return to Portfolio Home</span>
          </a>
        </div>
      </div>
    </main>
  );
}
