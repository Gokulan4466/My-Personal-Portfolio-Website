export interface ProfileConfig {
  fullName: string;
  heroName: string;
  professionalTitle: string;
  extendedTitle: string;
  heroIntro: string;
  typingRoles: string[];
  aboutHeading: string;
  aboutContent: string;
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
    phone: string;
    phoneDisplay: string;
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
  };
  terminalBanner: {
    host: string;
    user: string;
    statusLabel: string;
  };
}

/**
 * Centralized profile configuration for Gokulan V.
 * Edit values here to update the hero, about card, terminal output, contact details, and footer.
 */
export const profileConfig: ProfileConfig = {
  fullName: 'Gokulan V',
  heroName: 'GOKULAN V',
  professionalTitle: 'Cybersecurity Student | Aspiring Cybersecurity Engineer',
  extendedTitle:
    'Cybersecurity Student | Aspiring Cybersecurity Engineer | Ethical Hacking Enthusiast',
  heroIntro:
    'Passionate about cybersecurity, ethical hacking, and digital defense. Exploring vulnerabilities, strengthening security, and building a safer digital world.',
  typingRoles: [
    'Cybersecurity Enthusiast',
    'Aspiring Cybersecurity Engineer',
    'Ethical Hacking Learner',
    'Security Researcher',
    'Vulnerability Assessment Enthusiast',
  ],
  aboutHeading: 'About Me',
  aboutContent:
    'I am a passionate Cybersecurity student interested in ethical hacking, network security, and vulnerability assessment. I enjoy exploring security challenges, identifying vulnerabilities, and learning new techniques to protect digital systems. I continuously enhance my technical skills through hands-on projects, cybersecurity tools, and hackathon experiences. My goal is to become a skilled cybersecurity professional and contribute to building a safer digital world.',
  education: {
    college: 'SNS College of Engineering',
    degree: 'Bachelor of Engineering (B.E.)',
    shortDegree: 'B.E. Computer Science and Engineering',
    department: 'Computer Science and Engineering',
    academicYear: 'III Year',
    location: 'Coimbatore, Tamil Nadu, India',
    shortLocation: 'Coimbatore, India',
    domain: 'Cybersecurity',
  },
  contact: {
    heading: "Let's Connect and Secure the Digital World",
    subheading:
      'Open to cybersecurity internships, collaborative security projects, hackathon teams, and technical discussions.',
    email: 'gokulanv200610@gmail.com',
    phone: '9150221853',
    phoneDisplay: '+91 9150221853',
    location: 'Coimbatore, Tamil Nadu, India',
  },
  socialLinks: {
    linkedin: 'https://www.linkedin.com/in/gokulan-v-b6a85641b/',
    github: 'https://github.com/Gokulan4466',
    email: 'mailto:gokulanv200610@gmail.com',
  },
  assets: {
    // Replace with your personal portrait in public/images/ (e.g., '/images/gokulan-profile.jpg')
    profileImage: '/images/gokulan-profile.jpg',
    profileImageAlt: 'Gokulan V — Cybersecurity Student & Aspiring Cybersecurity Engineer',
    isPlaceholderAvatar: false,
    // Replace public/resume/Gokulan_V_Resume.pdf with your finalized CV PDF anytime
    resumeUrl: '/resume/Gokulan_V_Resume.pdf',
    resumeFileName: 'Gokulan_V_Resume.pdf',
  },
  terminalBanner: {
    host: 'cybersecurity',
    user: 'gokulan',
    statusLabel: 'SOC_WORKSPACE :: ACTIVE',
  },
};
