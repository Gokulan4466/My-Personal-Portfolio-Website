import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Terminal as TerminalIcon, Trash2 } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { journeyData } from '../data/journey';
import { profileConfig } from '../data/profile';
import { projectsData } from '../data/projects';
import { skillCategories, skillsData } from '../data/skills';

interface TerminalLine {
  id: number;
  kind: 'command' | 'output' | 'accent' | 'error';
  text: string;
}

const AVAILABLE_COMMANDS = [
  'whoami',
  'projects',
  'skills',
  'education',
  'journey',
  'contact',
  'help',
  'clear',
];

const INITIAL_LINES: TerminalLine[] = [
  {
    id: 1,
    kind: 'accent',
    text: 'Portfolio CLI Explorer — Read-Only Portfolio Summary',
  },
  {
    id: 2,
    kind: 'output',
    text: 'Type "help" or select a quick command to inspect profile, projects, skills, and education.',
  },
  { id: 3, kind: 'command', text: 'whoami' },
  { id: 4, kind: 'accent', text: profileConfig.fullName },
  { id: 5, kind: 'output', text: profileConfig.professionalTitle },
  {
    id: 6,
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
        response.push({ kind: 'accent', text: 'Available portfolio explorer commands:' });
        response.push({ kind: 'output', text: '  whoami      - Display identity and role' });
        response.push({ kind: 'output', text: '  projects    - View VulnShield AI and project entries' });
        response.push({ kind: 'output', text: '  skills      - List categorized technical skills' });
        response.push({ kind: 'output', text: '  education   - Show academic degree and institution' });
        response.push({ kind: 'output', text: '  journey     - Summarize learning milestones' });
        response.push({ kind: 'output', text: '  contact     - Show email, LinkedIn, and GitHub links' });
        response.push({ kind: 'output', text: '  clear       - Clear output view' });
        break;
      }

      case 'whoami': {
        response.push({ kind: 'accent', text: profileConfig.fullName });
        response.push({ kind: 'output', text: profileConfig.professionalTitle });
        response.push({
          kind: 'output',
          text: `Location: ${profileConfig.contact.location}`,
        });
        break;
      }

      case 'projects': {
        response.push({ kind: 'accent', text: '[PROJECTS]' });
        for (const proj of projectsData) {
          response.push({
            kind: 'output',
            text: `• ${proj.title} — ${proj.subtitle}`,
          });
          response.push({
            kind: 'output',
            text: `  Status: ${proj.implementationStatus}`,
          });
        }
        break;
      }

      case 'education': {
        response.push({ kind: 'accent', text: '[ACADEMIC_BACKGROUND]' });
        response.push({
          kind: 'output',
          text: `College    : ${profileConfig.education.college}`,
        });
        response.push({
          kind: 'output',
          text: `Degree     : ${profileConfig.education.degree} in ${profileConfig.education.department}`,
        });
        response.push({
          kind: 'output',
          text: `Year       : ${profileConfig.education.academicYear}`,
        });
        break;
      }

      case 'skills': {
        response.push({ kind: 'accent', text: '[TECHNICAL_SKILLS]' });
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
        response.push({ kind: 'accent', text: '[LEARNING_JOURNEY]' });
        for (const item of journeyData) {
          response.push({
            kind: 'output',
            text: `• ${item.sectionTag}: ${item.title} (${item.timeframe})`,
          });
        }
        break;
      }

      case 'contact': {
        response.push({ kind: 'accent', text: '[CONTACT_LINKS]' });
        response.push({ kind: 'output', text: `Email    : ${profileConfig.contact.email}` });
        response.push({ kind: 'output', text: `Location : ${profileConfig.contact.location}` });
        response.push({ kind: 'output', text: `LinkedIn : ${profileConfig.socialLinks.linkedin}` });
        response.push({ kind: 'output', text: `GitHub   : ${profileConfig.socialLinks.github}` });
        break;
      }

      default: {
        response.push({
          kind: 'error',
          text: `Unknown command "${trimmed}". Type "help" to view available commands.`,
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
          eyebrow="06 // Interactive Explorer"
          title="Portfolio CLI Explorer"
          subtitle="Quickly browse Gokulan's profile, VulnShield AI overview, technical skills, and contact links via a lightweight read-only command bar."
          align="center"
        />

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4 }}
          className="soc-glass overflow-hidden rounded-2xl border border-slate-800 shadow-2xl"
        >
          {/* Header Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/90 bg-[#070f1d] px-4 py-3">
            <div className="flex items-center gap-2 font-mono text-xs text-slate-300">
              <TerminalIcon className="h-4 w-4 text-sky-400" aria-hidden="true" />
              <span>{promptLabel}</span>
            </div>

            <button
              type="button"
              onClick={() => setLines([])}
              aria-label="Clear explorer output"
              className="inline-flex items-center gap-1 rounded-lg border border-slate-800 bg-slate-900 px-2.5 py-1 font-mono text-[11px] text-slate-400 hover:border-slate-700 hover:text-slate-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <Trash2 className="h-3 w-3" aria-hidden="true" />
              <span>Clear</span>
            </button>
          </div>

          {/* Quick Command Chips */}
          <div className="flex flex-wrap items-center gap-2 border-b border-slate-800/70 bg-[#060c18] px-4 py-2.5">
            <span className="font-mono text-[11px] text-slate-500">Quick inspect:</span>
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
                  className={`relative rounded-lg px-2.5 py-1 font-mono text-xs transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                    isSelected
                      ? 'text-sky-200'
                      : 'border border-slate-800 bg-slate-900/80 text-slate-300 hover:border-sky-400/50 hover:text-sky-200'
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
                      className="absolute inset-0 rounded-lg border border-sky-400/45 bg-sky-500/15"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{cmd}</span>
                </button>
              );
            })}
          </div>

          {/* Output Area */}
          <div
            ref={outputRef}
            onClick={() => inputRef.current?.focus()}
            className="h-72 cursor-text overflow-y-auto p-5 font-mono text-xs leading-relaxed sm:h-80 sm:text-sm"
            role="log"
            aria-live="polite"
            aria-label="Portfolio explorer output"
          >
            {lines.length === 0 ? (
              <p className="text-slate-500">
                Output cleared. Type &quot;help&quot; or select a command above.
              </p>
            ) : (
              lines.map((line) => {
                if (line.kind === 'command') {
                  return (
                    <div key={line.id} className="mt-2.5 first:mt-0">
                      <span className="text-sky-400">{promptLabel}</span>{' '}
                      <span className="text-slate-100">{line.text}</span>
                    </div>
                  );
                }

                if (line.kind === 'accent') {
                  return (
                    <div key={line.id} className="font-semibold text-sky-300">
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

          {/* Input Form */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-slate-800/80 bg-[#070f1d] px-5 py-3.5 font-mono text-xs sm:text-sm"
          >
            <label htmlFor="terminal-command-input" className="shrink-0 text-sky-400">
              {promptLabel}
            </label>
            <input
              ref={inputRef}
              id="terminal-command-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder='Enter command (e.g. "projects", "skills", "help")...'
              autoComplete="off"
              spellCheck={false}
              className="w-full bg-transparent text-slate-100 placeholder:text-slate-600 focus:outline-none"
            />
            <button
              type="submit"
              className="shrink-0 rounded-lg border border-sky-400/35 bg-sky-500/10 px-3 py-1 text-xs font-medium text-sky-300 hover:bg-sky-500/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              Run
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
