export type CredentialKind =
  | 'Academic Foundation'
  | 'Certification Slot'
  | 'Hackathon / CTF Slot'
  | 'Workshop / Course Slot';

export interface CredentialEntry {
  id: string;
  kind: CredentialKind;
  title: string;
  issuer: string;
  status: string;
  description: string;
  isEditablePlaceholder?: boolean;
  iconName: string;
}

/**
 * Centralized Certifications, Courses & Achievements registry.
 * Only factual portfolio entries are listed; placeholders remain clearly marked
 * until real certificate IDs, hackathon results, or workshops are added.
 */
export const certificationsData: CredentialEntry[] = [
  {
    id: 'be-cse-sns',
    kind: 'Academic Foundation',
    title: 'Bachelor of Engineering in Computer Science Engineering',
    issuer: 'SNS College of Engineering, Coimbatore',
    status: 'III Year (In Progress)',
    description:
      'Undergraduate engineering coursework covering computer networks, operating systems, database management, and software development.',
    isEditablePlaceholder: false,
    iconName: 'GraduationCap',
  },
  {
    id: 'certifications-placeholder',
    kind: 'Certification Slot',
    title: 'Cybersecurity Certifications',
    issuer: 'Editable Addition Slot — src/data/certifications.ts',
    status: 'Pending Verified Entries',
    description:
      'Reserved for verified cybersecurity certifications, exam credentials, and verification links as you earn them. No unverified certificate IDs are displayed.',
    isEditablePlaceholder: true,
    iconName: 'FileBadge2',
  },
  {
    id: 'hackathons-workshops-placeholder',
    kind: 'Hackathon / CTF Slot',
    title: 'Hackathons, Workshops & Technical Courses',
    issuer: 'Editable Addition Slot — src/data/certifications.ts',
    status: 'Pending Verified Entries',
    description:
      'Reserved for specific hackathon participation details, security workshops attended, and completed coursework titles with dates.',
    isEditablePlaceholder: true,
    iconName: 'Award',
  },
];
