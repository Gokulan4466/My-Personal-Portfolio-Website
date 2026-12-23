import {
  Activity,
  Atom,
  BookOpen,
  Bug,
  Code2,
  Compass,
  Cpu,
  Crosshair,
  FileCode2,
  FileWarning,
  FolderGit2,
  GitBranch,
  GlobeLock,
  GraduationCap,
  Network,
  Palette,
  Radar,
  ScanSearch,
  Server,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Siren,
  Terminal,
  TerminalSquare,
  Trophy,
  Wifi,
  Wrench,
  type LucideIcon,
} from 'lucide-react';

const ICON_MAP: Record<string, LucideIcon> = {
  Activity,
  Atom,
  BookOpen,
  Bug,
  Code2,
  Compass,
  Cpu,
  Crosshair,
  FileCode2,
  FileWarning,
  FolderGit2,
  GitBranch,
  GlobeLock,
  GraduationCap,
  Network,
  Palette,
  Radar,
  ScanSearch,
  Server,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Siren,
  Terminal,
  TerminalSquare,
  Trophy,
  Wifi,
  Wrench,
};

interface DynamicIconProps {
  name: string;
  className?: string;
}

export function DynamicIcon({ name, className = 'h-5 w-5' }: DynamicIconProps) {
  const IconComponent = ICON_MAP[name] ?? Shield;
  return <IconComponent className={className} aria-hidden="true" />;
}
