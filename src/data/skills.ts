export type SkillLevelTag =
  | 'Core Focus'
  | 'Hands-on Practice'
  | 'Foundational'
  | 'Active Stack';

export type SkillCategoryId =
  | 'cybersecurity'
  | 'programming'
  | 'security-tools'
  | 'dev-tools';

export interface SkillEntry {
  id: string;
  name: string;
  category: SkillCategoryId;
  focusTag: SkillLevelTag;
  summary: string;
  iconName: string;
}

export interface SkillCategoryMeta {
  id: SkillCategoryId;
  title: string;
  subtitle: string;
  accent: 'cyan' | 'emerald';
}

export const skillCategories: SkillCategoryMeta[] = [
  {
    id: 'cybersecurity',
    title: 'Cybersecurity Skills',
    subtitle: 'Offensive fundamentals, defensive analysis, and web/network security domains',
    accent: 'emerald',
  },
  {
    id: 'programming',
    title: 'Programming Skills',
    subtitle: 'Scripting, automation, and web application logic',
    accent: 'cyan',
  },
  {
    id: 'security-tools',
    title: 'Security Tools',
    subtitle: 'Reconnaissance, traffic inspection, and vulnerability testing utilities',
    accent: 'emerald',
  },
  {
    id: 'dev-tools',
    title: 'Development Tools',
    subtitle: 'Modern frontend/backend engineering and version control workflow',
    accent: 'cyan',
  },
];

/**
 * Centralized editable skills registry.
 * Represents authentic current focus and learning domains without inflated proficiency percentages.
 */
export const skillsData: SkillEntry[] = [
  // Cybersecurity Skills
  {
    id: 'ethical-hacking',
    name: 'Ethical Hacking',
    category: 'cybersecurity',
    focusTag: 'Core Focus',
    summary: 'Authorized reconnaissance, enumeration methodology, and responsible security testing.',
    iconName: 'ShieldAlert',
  },
  {
    id: 'pentest-fundamentals',
    name: 'Penetration Testing Fundamentals',
    category: 'cybersecurity',
    focusTag: 'Foundational',
    summary: 'Structured testing lifecycle: scoping, scanning, enumeration, and reporting.',
    iconName: 'Crosshair',
  },
  {
    id: 'vulnerability-assessment',
    name: 'Vulnerability Assessment',
    category: 'cybersecurity',
    focusTag: 'Core Focus',
    summary: 'Identifying misconfigurations, weak controls, and exposure patterns across systems.',
    iconName: 'ScanSearch',
  },
  {
    id: 'web-app-security',
    name: 'Web Application Security',
    category: 'cybersecurity',
    focusTag: 'Hands-on Practice',
    summary: 'Analyzing HTTP flows, authentication surfaces, input validation, and session security.',
    iconName: 'GlobeLock',
  },
  {
    id: 'network-security',
    name: 'Network Security',
    category: 'cybersecurity',
    focusTag: 'Core Focus',
    summary: 'Understanding TCP/IP behavior, port exposure, packet analysis, and perimeter defense.',
    iconName: 'Network',
  },
  {
    id: 'owasp-top-10',
    name: 'OWASP Top 10',
    category: 'cybersecurity',
    focusTag: 'Hands-on Practice',
    summary: 'Studying injection flaws, broken access control, XSS, and secure coding mitigations.',
    iconName: 'FileWarning',
  },
  {
    id: 'security-analysis',
    name: 'Security Analysis',
    category: 'cybersecurity',
    focusTag: 'Foundational',
    summary: 'Reviewing logs, anomalous request patterns, and defensive posture indicators.',
    iconName: 'Activity',
  },
  {
    id: 'incident-response',
    name: 'Incident Response Fundamentals',
    category: 'cybersecurity',
    focusTag: 'Foundational',
    summary: 'Core triage workflow: detection, containment concepts, eradication, and recovery.',
    iconName: 'Siren',
  },

  // Programming Skills
  {
    id: 'python',
    name: 'Python',
    category: 'programming',
    focusTag: 'Active Stack',
    summary: 'Writing security utilities, parsing logs, and automating repetitive analysis tasks.',
    iconName: 'Terminal',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'programming',
    focusTag: 'Active Stack',
    summary: 'Building interactive web applications and understanding client-side execution models.',
    iconName: 'Code2',
  },

  // Security Tools
  {
    id: 'kali-linux',
    name: 'Kali Linux',
    category: 'security-tools',
    focusTag: 'Hands-on Practice',
    summary: 'Primary Linux environment for security labs, CLI utilities, and network testing.',
    iconName: 'TerminalSquare',
  },
  {
    id: 'nmap',
    name: 'Nmap',
    category: 'security-tools',
    focusTag: 'Hands-on Practice',
    summary: 'Host discovery, port scanning, service fingerprinting, and NSE basics in lab networks.',
    iconName: 'Radar',
  },
  {
    id: 'burp-suite',
    name: 'Burp Suite',
    category: 'security-tools',
    focusTag: 'Hands-on Practice',
    summary: 'HTTP/HTTPS proxy interception, request inspection, and web vulnerability testing.',
    iconName: 'Bug',
  },
  {
    id: 'wireshark',
    name: 'Wireshark',
    category: 'security-tools',
    focusTag: 'Hands-on Practice',
    summary: 'Packet capture filtering and protocol-level traffic inspection for diagnostics.',
    iconName: 'Wifi',
  },
  {
    id: 'metasploit',
    name: 'Metasploit',
    category: 'security-tools',
    focusTag: 'Foundational',
    summary: 'Learning framework architecture, auxiliary modules, and controlled lab validation.',
    iconName: 'Cpu',
  },
  {
    id: 'owasp-zap',
    name: 'OWASP ZAP',
    category: 'security-tools',
    focusTag: 'Foundational',
    summary: 'Baseline web application scanning and passive/active security header inspection.',
    iconName: 'ShieldCheck',
  },

  // Development Tools
  {
    id: 'html',
    name: 'HTML',
    category: 'dev-tools',
    focusTag: 'Active Stack',
    summary: 'Semantic markup and accessible document structure for modern web interfaces.',
    iconName: 'FileCode2',
  },
  {
    id: 'css',
    name: 'CSS',
    category: 'dev-tools',
    focusTag: 'Active Stack',
    summary: 'Responsive layout systems, Tailwind styling, and refined dark-mode interfaces.',
    iconName: 'Palette',
  },
  {
    id: 'react',
    name: 'React.js',
    category: 'dev-tools',
    focusTag: 'Active Stack',
    summary: 'Component-driven UI engineering with TypeScript and state-safe patterns.',
    iconName: 'Atom',
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    category: 'dev-tools',
    focusTag: 'Foundational',
    summary: 'Server-side APIs, serverless handlers, and JavaScript tooling.',
    iconName: 'Server',
  },
  {
    id: 'git',
    name: 'Git',
    category: 'dev-tools',
    focusTag: 'Active Stack',
    summary: 'Branching workflows, commit hygiene, and collaborative code management.',
    iconName: 'GitBranch',
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'dev-tools',
    focusTag: 'Active Stack',
    summary: 'Repository hosting, project documentation, and open-source portfolio publishing.',
    iconName: 'FolderGit2',
  },
];
