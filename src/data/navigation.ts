export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export const navigationItems: NavItem[] = [
  { id: 'hero', label: 'Home', href: '#hero' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'journey', label: 'Journey', href: '#journey' },
  { id: 'terminal', label: 'Terminal', href: '#terminal' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];
