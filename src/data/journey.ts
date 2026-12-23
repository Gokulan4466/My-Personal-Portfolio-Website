export interface JourneyMilestone {
  id: string;
  sectionTag: string;
  title: string;
  timeframe: string;
  organizationOrContext: string;
  description: string;
  highlights: string[];
  iconName: string;
  status: 'completed' | 'active' | 'target';
}

/**
 * Centralized Cybersecurity Learning Journey configuration.
 * Authentic academic and self-directed learning milestones — no fabricated certifications or jobs.
 */
export const journeyData: JourneyMilestone[] = [
  {
    id: 'academic-journey',
    sectionTag: 'Academic Journey',
    title: 'B.E. Computer Science and Engineering (III Year)',
    timeframe: 'Ongoing — III Year',
    organizationOrContext: 'SNS College of Engineering, Coimbatore',
    description:
      'Building a strong computer science foundation across operating systems, computer networks, data structures, and web engineering while specializing self-study toward cybersecurity.',
    highlights: [
      'Core CS coursework supporting systems and network fundamentals',
      'Applying software engineering discipline to secure web development',
    ],
    iconName: 'GraduationCap',
    status: 'active',
  },
  {
    id: 'cybersecurity-learning',
    sectionTag: 'Cybersecurity Learning',
    title: 'Core Security Concepts & Defense Foundations',
    timeframe: 'Continuous Learning',
    organizationOrContext: 'Self-Directed Study & Security Labs',
    description:
      'Developing structured knowledge of the CIA triad, threat modeling, OWASP Top 10 web vulnerabilities, network security architecture, and incident response fundamentals.',
    highlights: [
      'Studying common web and network attack surfaces',
      'Learning defensive mitigation strategies and secure coding principles',
    ],
    iconName: 'Shield',
    status: 'active',
  },
  {
    id: 'ethical-hacking-practice',
    sectionTag: 'Ethical Hacking Practice',
    title: 'Hands-On Vulnerability Assessment & Lab Practice',
    timeframe: 'Active Practice',
    organizationOrContext: 'Controlled Practice Environments',
    description:
      'Practicing ethical reconnaissance, enumeration, and vulnerability analysis strictly in authorized lab environments to understand how weaknesses arise and how to remediate them.',
    highlights: [
      'Methodical enumeration and vulnerability identification workflows',
      'Focus on clear documentation and root-cause remediation',
    ],
    iconName: 'Terminal',
    status: 'active',
  },
];
