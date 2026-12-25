export type SkillLevelTag =
  | 'Core Focus'
  | 'Hands-on Lab'
  | 'Foundational'
  | 'Active Stack';

export type SkillCategoryId =
  | 'programming'
  | 'operating-systems'
  | 'networking'
  | 'cybersecurity'
  | 'security-tools'
  | 'development';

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
}

export const skillCategories: SkillCategoryMeta[] = [
  {
    id: 'programming',
    title: 'Programming',
    subtitle: 'Languages used for security automation, data querying, and application logic',
  },
  {
    id: 'operating-systems',
    title: 'Operating Systems',
    subtitle: 'Environments used for coursework, system administration, and security labs',
  },
  {
    id: 'networking',
    title: 'Networking',
    subtitle: 'Protocol and traffic fundamentals underlying network and web security',
  },
  {
    id: 'cybersecurity',
    title: 'Cybersecurity',
    subtitle: 'Core assessment, analysis, and vulnerability management concepts',
  },
  {
    id: 'security-tools',
    title: 'Security Tools',
    subtitle: 'Practical scanning, packet inspection, and web testing utilities',
  },
  {
    id: 'development',
    title: 'Development',
    subtitle: 'Frameworks, version control, and relational data tooling for secure builds',
  },
];

/**
 * Centralized editable skills registry.
 * Represents authentic learned skills and current focus without inflated percentage bars.
 */
export const skillsData: SkillEntry[] = [
  // Programming
  {
    id: 'python',
    name: 'Python',
    category: 'programming',
    focusTag: 'Active Stack',
    summary: 'Backend APIs, vulnerability data processing, and security utility scripting.',
    iconName: 'Terminal',
  },
  {
    id: 'java',
    name: 'Java',
    category: 'programming',
    focusTag: 'Foundational',
    summary: 'Object-oriented programming and core computer science coursework.',
    iconName: 'Code2',
  },
  {
    id: 'sql',
    name: 'SQL',
    category: 'programming',
    focusTag: 'Active Stack',
    summary: 'Structured database querying, schema design, and relational data analysis.',
    iconName: 'Database',
  },

  // Operating Systems
  {
    id: 'linux',
    name: 'Linux',
    category: 'operating-systems',
    focusTag: 'Hands-on Lab',
    summary: 'Command-line workflows, permissions, process inspection, and service configuration.',
    iconName: 'TerminalSquare',
  },
  {
    id: 'windows',
    name: 'Windows',
    category: 'operating-systems',
    focusTag: 'Foundational',
    summary: 'Desktop administration, networking diagnostics, and development environment setup.',
    iconName: 'Laptop',
  },
  {
    id: 'kali-linux',
    name: 'Kali Linux',
    category: 'operating-systems',
    focusTag: 'Hands-on Lab',
    summary: 'Dedicated security lab environment for authorized reconnaissance and testing tools.',
    iconName: 'Shield',
  },

  // Networking
  {
    id: 'tcp-ip',
    name: 'TCP/IP',
    category: 'networking',
    focusTag: 'Core Focus',
    summary: 'Addressing, ports, handshakes, and packet-level transport behavior.',
    iconName: 'Network',
  },
  {
    id: 'dns',
    name: 'DNS',
    category: 'networking',
    focusTag: 'Foundational',
    summary: 'Name resolution flow, record types, and basic enumeration concepts.',
    iconName: 'Globe',
  },
  {
    id: 'http-https',
    name: 'HTTP/HTTPS',
    category: 'networking',
    focusTag: 'Core Focus',
    summary: 'Request/response anatomy, headers, status codes, cookies, and TLS basics.',
    iconName: 'GlobeLock',
  },
  {
    id: 'networking-fundamentals',
    name: 'Networking Fundamentals',
    category: 'networking',
    focusTag: 'Core Focus',
    summary: 'OSI layers, subnetting basics, routing concepts, and traffic diagnostics.',
    iconName: 'Wifi',
  },

  // Cybersecurity
  {
    id: 'vulnerability-assessment',
    name: 'Vulnerability Assessment',
    category: 'cybersecurity',
    focusTag: 'Core Focus',
    summary: 'Identifying misconfigurations, weak controls, and exposure patterns across systems.',
    iconName: 'ScanSearch',
  },
  {
    id: 'security-analysis',
    name: 'Security Analysis',
    category: 'cybersecurity',
    focusTag: 'Core Focus',
    summary: 'Reviewing findings, logs, and anomalous request flows to assess risk.',
    iconName: 'Activity',
  },
  {
    id: 'owasp-top-10',
    name: 'OWASP Top 10',
    category: 'cybersecurity',
    focusTag: 'Hands-on Lab',
    summary: 'Studying injection flaws, broken access control, XSS, and secure mitigations.',
    iconName: 'FileWarning',
  },
  {
    id: 'vulnerability-management',
    name: 'Vulnerability Management',
    category: 'cybersecurity',
    focusTag: 'Core Focus',
    summary: 'CVE tracking, deduplication, CVSS/EPSS prioritization concepts, and remediation tracking.',
    iconName: 'ShieldAlert',
  },
  {
    id: 'security-fundamentals',
    name: 'Security Fundamentals',
    category: 'cybersecurity',
    focusTag: 'Foundational',
    summary: 'CIA triad, least privilege, authentication controls, and threat awareness.',
    iconName: 'ShieldCheck',
  },

  // Security Tools
  {
    id: 'nmap',
    name: 'Nmap',
    category: 'security-tools',
    focusTag: 'Hands-on Lab',
    summary: 'Host discovery, port scanning, and service fingerprinting in authorized labs.',
    iconName: 'Radar',
  },
  {
    id: 'wireshark',
    name: 'Wireshark',
    category: 'security-tools',
    focusTag: 'Hands-on Lab',
    summary: 'Packet capture filtering and protocol-level traffic inspection.',
    iconName: 'Wifi',
  },
  {
    id: 'burp-suite',
    name: 'Burp Suite',
    category: 'security-tools',
    focusTag: 'Hands-on Lab',
    summary: 'HTTP proxy interception, request analysis, and web testing workflows.',
    iconName: 'Bug',
  },
  {
    id: 'owasp-zap',
    name: 'OWASP ZAP',
    category: 'security-tools',
    focusTag: 'Foundational',
    summary: 'Baseline web scanning and security header inspection.',
    iconName: 'ShieldCheck',
  },

  // Development
  {
    id: 'react-js',
    name: 'React.js',
    category: 'development',
    focusTag: 'Active Stack',
    summary: 'Building responsive, typed frontend interfaces and security dashboards.',
    iconName: 'Atom',
  },
  {
    id: 'fastapi',
    name: 'FastAPI',
    category: 'development',
    focusTag: 'Active Stack',
    summary: 'Building structured Python REST APIs with schema validation.',
    iconName: 'Zap',
  },
  {
    id: 'git',
    name: 'Git',
    category: 'development',
    focusTag: 'Active Stack',
    summary: 'Branching, commit hygiene, and collaborative version control.',
    iconName: 'GitBranch',
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'development',
    focusTag: 'Active Stack',
    summary: 'Repository hosting, project documentation, and portfolio publishing.',
    iconName: 'FolderGit2',
  },
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    category: 'development',
    focusTag: 'Active Stack',
    summary: 'Relational persistence for vulnerability records and structured application data.',
    iconName: 'Database',
  },
];
