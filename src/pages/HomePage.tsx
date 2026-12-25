import { AboutSection } from '../sections/AboutSection';
import { CertificationsSection } from '../sections/CertificationsSection';
import { ContactSection } from '../sections/ContactSection';
import { HeroSection } from '../sections/HeroSection';
import { JourneySection } from '../sections/JourneySection';
import { ProjectsSection } from '../sections/ProjectsSection';
import { SkillsSection } from '../sections/SkillsSection';
import { TerminalSection } from '../sections/TerminalSection';

export function HomePage() {
  return (
    <main id="main-content" className="relative z-10">
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <SkillsSection />
      <CertificationsSection />
      <JourneySection />
      <TerminalSection />
      <ContactSection />
    </main>
  );
}
