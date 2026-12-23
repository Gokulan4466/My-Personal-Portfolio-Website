import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ShieldCheck, Terminal as TerminalIcon, Trash2 } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { journeyData } from '../data/journey';
import { profileConfig } from '../data/profile';
import { skillCategories, skillsData } from '../data/skills';

interface TerminalLine {
  id: number;
  kind: 'command' | 'output' | 'accent' | 'error';
  text: string;
}

const AVAILABLE_COMMANDS = [
  'whoami',
  'skills',
  'education',
  'contact',
  'journey',
  'help',
  'clear',
];

const INITIAL_LINES: TerminalLine[] = [
  {
    id: 1,
    kind: 'accent',
    text: 'GV-SOC Interactive Portfolio Terminal [Safe Frontend Simulation]',
  },
  {
    id: 2,
    kind: 'output',
    text: 'Type "help" or click any command chip below to inspect portfolio data.',
  },
  { id: 3, kind: 'command', text: 'whoami' },
  { id: 4, kind: 'accent', text: profileConfig.fullName },
  { id: 5, kind: 'output', text: 'Cybersecurity Student' },
  { id: 6, kind: 'output', text: 'Aspiring Cybersecurity Engineer' },
  {
    id: 7,
    kind: 'output',
    text: `${profileConfig.education.shortDegree} · ${profileConfig.education.college}`,
  },
];

export function TerminalSection() {
  const prefersReducedMotion = useReducedMotion();
  const [lines, setLines] = useState<TerminalLine[]>(INITIAL_LINES);
  const [input, setInput] = useState('');
  const [activeChip, setActiveChip] = useState<string>('whoami');
  const [history, setHistory] = useState<string[]>(['whoami']);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const outputRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const nextIdRef = useRef(100);

  const promptLabel = `${profileConfig.terminalBanner.user}@${profileConfig.terminalBanner.host}:~$`;

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [lines]);

  const appendEntries = (entries: Array<{ kind: TerminalLine['kind']; text: string }>) => {
    setLines((prev) => [
      ...prev,
      ...entries.map((entry) => {
        nextIdRef.current += 1;
        return { id: nextIdRef.current, ...entry };
      }),
    ]);
  };

  const executeCommand = (rawCommand: string) => {
    const trimmed = rawCommand.trim();
    if (!trimmed) return;

    const cmd = trimmed.toLowerCase();
    if (AVAILABLE_COMMANDS.includes(cmd)) setActiveChip(cmd);
    setHistory((prev) => [trimmed, ...prev.slice(0, 29)]);
    setHistoryIndex(-1);

    if (cmd === 'clear') {
      setLines([]);
      return;
    }

    const response: Array<{ kind: TerminalLine['kind']; text: string }> = [
      { kind: 'command', text: trimmed },
    ];

    switch (cmd) {
      case 'help': {
        response.push({ kind: 'accent', text: 'Available safe portfolio commands:' });
        response.push({ kind: 'output', text: '  whoami      - Display operator identity & title' });
        response.push({ kind: 'output', text: '  skills      - List cybersecurity, coding & tool capabilities' });
        response.push({ kind: 'output', text: '  education   - Show academic degree & institution details' });
        response.push({ kind: 'output', text: '  journey     - Summarize cybersecurity learning milestones' });
        response.push({ kind: 'output', text: '  contact     - Print verified email, phone & social links' });
        response.push({ kind: 'output', text: '  clear       - Clear terminal output buffer' });
        break;
      }

      case 'whoami': {
        response.push({ kind: 'accent', text: profileConfig.fullName });
        response.push({ kind: 'output', text: 'Cybersecurity Student' });
        response.push({ kind: 'output', text: 'Aspiring Cybersecurity Engineer' });
        response.push({
          kind: 'output',
          text: `Location: ${profileConfig.contact.location}`,
        });
        break;
      }

      case 'education': {
        response.push({ kind: 'accent', text: '[ACADEMIC_RECORD]' });
        response.push({
          kind: 'output',
          text: `College   : ${profileConfig.education.college}`,
        });
        response.push({
          kind: 'output',
          text: `Degree    : ${profileConfig.education.degree} - ${profileConfig.education.department}`,
        });
        response.push({
          kind: 'output',
          text: `Year      : ${profileConfig.education.academicYear}`,
        });
        response.push({
          kind: 'output',
          text: `Domain    : ${profileConfig.education.domain}`,
        });
        break;
      }

      case 'skills': {
        response.push({ kind: 'accent', text: '[TECHNICAL_SKILLS_REGISTRY]' });
        for (const cat of skillCategories) {
          const names = skillsData
            .filter((s) => s.category === cat.id)
            .map((s) => s.name)
            .join(', ');
          response.push({ kind: 'output', text: `${cat.title}: ${names}` });
        }
        break;
      }

      case 'journey': {
        response.push({ kind: 'accent', text: '[CYBERSECURITY_LEARNING_TIMELINE]' });
        for (const item of journeyData) {
          response.push({
            kind: 'output',
            text: `• ${item.sectionTag}: ${item.title} (${item.timeframe})`,
          });
        }
        break;
      }

      case 'contact': {
        response.push({ kind: 'accent', text: '[CONTACT_ENDPOINTS]' });
        response.push({ kind: 'output', text: `Email    : ${profileConfig.contact.email}` });
        response.push({ kind: 'output', text: `Phone    : ${profileConfig.contact.phoneDisplay}` });
        response.push({ kind: 'output', text: `Location : ${profileConfig.contact.location}` });
        response.push({ kind: 'output', text: `GitHub   : ${profileConfig.socialLinks.github}` });
        response.push({ kind: 'output', text: `LinkedIn : ${profileConfig.socialLinks.linkedin}` });
        break;
      }

      default: {
        response.push({
          kind: 'error',
          text: `Command not recognized: "${trimmed}". Type "help" to view allowed portfolio commands.`,
        });
      }
    }

    appendEntries(response);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    executeCommand(input);
    setInput('');
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length === 0) return;
      const nextIdx = Math.min(historyIndex + 1, history.length - 1);
      setHistoryIndex(nextIdx);
      setInput(history[nextIdx]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex <= 0) {
        setHistoryIndex(-1);
        setInput('');
      } else {
        const nextIdx = historyIndex - 1;
        setHistoryIndex(nextIdx);
        setInput(history[nextIdx]);
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const val = input.trim().toLowerCase();
      if (!val) return;
      const match = AVAILABLE_COMMANDS.find((cmd) => cmd.startsWith(val));
      if (match) setInput(match);
    }
  };

  return (
    <section id="terminal" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="04 // Interactive Console"
          title="Security Portfolio Terminal"
          subtitle="Query Gokulan's profile, skills, education, learning journey, and contact details via a safe frontend CLI simulation."
          align="center"
        />

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="soc-glass terminal-scanlines overflow-hidden rounded-2xl border border-slate-800 shadow-2xl"
        >
          {/* Terminal Title Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/90 bg-[#080d18] px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-rose-500/80" aria-hidden="true" />
              <span className="h-3 w-3 rounded-full bg-amber-400/80" aria-hidden="true" />
              <span className="h-3 w-3 rounded-full bg-emerald-400/80" aria-hidden="true" />
              <div className="ml-2 flex items-center gap-2 font-mono text-xs text-slate-300">
                <TerminalIcon className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
                <span>{promptLabel}</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300">
                <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                <span>SAFE SIMULATION</span>
              </span>
              <button
                type="button"
                onClick={() => setLines([])}
                aria-label="Clear terminal output"
                className="inline-flex items-center gap-1 rounded-lg border border-slate-800 bg-slate-900 px-2.5 py-1 font-mono text-[11px] text-slate-400 transition hover:border-slate-700 hover:text-slate-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <Trash2 className="h-3 w-3" aria-hidden="true" />
                <span>Clear</span>
              </button>
            </div>
          </div>

          {/* Quick Command Chips */}
          <div className="flex flex-wrap items-center gap-2 border-b border-slate-800/70 bg-[#060d1b] px-4 py-2.5">
            <span className="font-mono text-[11px] text-slate-500">Quick run:</span>
            {AVAILABLE_COMMANDS.filter((c) => c !== 'clear').map((cmd) => {
              const isSelected = activeChip === cmd;
              return (
                <button
                  key={cmd}
                  type="button"
                  onClick={() => {
                    executeCommand(cmd);
                    inputRef.current?.focus();
                  }}
                  className={`relative rounded-lg px-2.5 py-1 font-mono text-xs transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                    isSelected
                      ? 'text-cyan-200'
                      : 'border border-slate-800 bg-slate-900/80 text-cyan-300/90 hover:border-cyan-500/50 hover:bg-cyan-500/10'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="terminal-cmd-bubble"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 420, damping: 32 }
                      }
                      className="absolute inset-0 rounded-lg border border-cyan-400/50 bg-gradient-to-r from-cyan-500/20 to-emerald-500/15 shadow-[0_0_16px_-4px_rgba(56,189,248,0.45)]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{cmd}</span>
                </button>
              );
            })}
          </div>

          {/* Terminal Output Area */}
          <div
            ref={outputRef}
            onClick={() => inputRef.current?.focus()}
            className="h-80 cursor-text overflow-y-auto p-5 font-mono text-xs leading-relaxed sm:h-96 sm:text-sm"
            role="log"
            aria-live="polite"
            aria-label="Terminal output"
          >
            {lines.length === 0 ? (
              <p className="text-slate-500">
                Terminal buffer cleared. Type &quot;help&quot; or select a command above.
              </p>
            ) : (
              lines.map((line) => {
                if (line.kind === 'command') {
                  return (
                    <div key={line.id} className="mt-2.5 first:mt-0">
                      <span className="text-emerald-400">{promptLabel}</span>{' '}
                      <span className="text-cyan-200">{line.text}</span>
                    </div>
                  );
                }

                if (line.kind === 'accent') {
                  return (
                    <div key={line.id} className="font-semibold text-emerald-300">
                      {line.text}
                    </div>
                  );
                }

                if (line.kind === 'error') {
                  return (
                    <div key={line.id} className="text-rose-400">
                      {line.text}
                    </div>
                  );
                }

                return (
                  <div key={line.id} className="whitespace-pre-wrap text-slate-300">
                    {line.text}
                  </div>
                );
              })
            )}
          </div>

          {/* Terminal Input Form */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-slate-800/80 bg-[#070c16] px-5 py-3.5 font-mono text-xs sm:text-sm"
          >
            <label htmlFor="terminal-command-input" className="shrink-0 text-emerald-400">
              {promptLabel}
            </label>
            <input
              ref={inputRef}
              id="terminal-command-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder='Enter command (e.g. "whoami", "skills", "help")...'
              autoComplete="off"
              spellCheck={false}
              className="w-full bg-transparent text-cyan-200 placeholder:text-slate-600 focus:outline-none"
            />
            <button
              type="submit"
              className="shrink-0 rounded-lg border border-cyan-500/35 bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-300 transition hover:bg-cyan-500/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              Run
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
