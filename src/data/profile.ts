export interface ProfileConfig {
  fullName: string;
  heroName: string;
  professionalTitle: string;
  heroIntro: string;
  typingRoles: string[];
  aboutHeading: string;
  aboutParagraphs: string[];
  careerObjective: string;
  education: {
    college: string;
    degree: string;
    shortDegree: string;
    department: string;
    academicYear: string;
    location: string;
    shortLocation: string;
    domain: string;
  };
  contact: {
    heading: string;
    subheading: string;
    email: string;
    location: string;
  };
  socialLinks: {
    linkedin: string;
    github: string;
    email: string;
  };
  assets: {
    profileImage: string;
    profileImageAlt: string;
    isPlaceholderAvatar: boolean;
    resumeUrl: string;
    resumeFileName: string;
    resumeIsPlaceholder: boolean;
    resumePlaceholderNote: string;
  };
  terminalBanner: {
    host: string;
    user: string;
    statusLabel: string;
  };
}

/**
 * Centralized profile configuration for Gokulan V.
 * Edit values here to update the hero, about section, explorer, contact details, and footer.
 */
export const profileConfig: ProfileConfig = {
  fullName: 'Gokulan V',
  heroName: 'Gokulan V',
  professionalTitle: 'Cybersecurity Student | Aspiring Cybersecurity Engineer',
  heroIntro:
    'Building practical cybersecurity skills through security projects, vulnerability analysis, ethical hacking labs, and secure system development. Passionate about understanding security threats, identifying vulnerabilities, and developing effective solutions to protect digital systems.',
  typingRoles: [
    'Vulnerability Assessment & Prioritization',
    'Web Application & Network Security',
    'Ethical Hacking Lab Practice',
    'Secure System Development',
  ],
  aboutHeading: 'About Me',
  aboutParagraphs: [
    'I am a III Year Bachelor of Engineering student in Computer Science Engineering at SNS College of Engineering, Coimbatore. Alongside core computer science coursework in operating systems, networks, and databases, I focus my learning on cybersecurity engineering and defensive system design.',
    'My practical experience centers on vulnerability assessment, OWASP Top 10 web security analysis, network traffic inspection, and building security tooling such as VulnShield AI—an academic vulnerability management and prioritization platform designed to organize CVEs, risk scoring, and triage workflows.',
    'Through hands-on lab practice with Linux, Nmap, Burp Suite, Wireshark, and OWASP ZAP, I am developing structured habits in identifying weaknesses, explaining security impact clearly, and supporting remediation. My goal is to grow into a skilled Cybersecurity Engineer contributing to vulnerability management, application security, and secure software engineering.',
  ],
  careerObjective:
    'Become a skilled cybersecurity engineer with practical knowledge of vulnerability assessment, ethical hacking, network security, web application security, security analysis, and secure system development.',
  education: {
    college: 'SNS College of Engineering',
    degree: 'Bachelor of Engineering',
    shortDegree: 'B.E. Computer Science Engineering',
    department: 'Computer Science Engineering',
    academicYear: 'III Year',
    location: 'Coimbatore, Tamil Nadu, India',
    shortLocation: 'Coimbatore, Tamil Nadu',
    domain: 'Cybersecurity & Vulnerability Management',
  },
  contact: {
    heading: 'Get in Touch',
    subheading:
      'Open to cybersecurity internships, collaborative security engineering projects, and technical conversations.',
    email: 'gokulanv200610@gmail.com',
    location: 'Coimbatore, Tamil Nadu, India',
  },
  socialLinks: {
    linkedin: 'https://www.linkedin.com/in/gokulan-v-b6a85641b/',
    github: 'https://github.com/Gokulan4466',
    email: 'mailto:gokulanv200610@gmail.com',
  },
  assets: {
    profileImage: '/images/gokulan-profile.jpg',
    profileImageAlt: 'Gokulan V — Cybersecurity Student and Aspiring Cybersecurity Engineer',
    isPlaceholderAvatar: false,
    // Replace public/resume/Gokulan_V_Resume.pdf with your finalized CV PDF before applications
    resumeUrl: '/resume/Gokulan_V_Resume.pdf',
    resumeFileName: 'Gokulan_V_Resume_Template.pdf',
    resumeIsPlaceholder: true,
    resumePlaceholderNote:
      'Editable resume template PDF included — replace public/resume/Gokulan_V_Resume.pdf with your finalized CV.',
  },
  terminalBanner: {
    host: 'portfolio',
    user: 'gokulan',
    statusLabel: 'B.E. CSE (III Year) · SNS College of Engineering',
  },
};
