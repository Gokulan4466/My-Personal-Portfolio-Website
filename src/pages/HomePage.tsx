import { AboutSection } from '../sections/AboutSection';
import { ContactSection } from '../sections/ContactSection';
import { HeroSection } from '../sections/HeroSection';
import { JourneySection } from '../sections/JourneySection';
import { SkillsSection } from '../sections/SkillsSection';
import { TerminalSection } from '../sections/TerminalSection';

export function HomePage() {
  return (
    <main id="main-content" className="relative z-10">
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <JourneySection />
      <TerminalSection />
      <ContactSection />
    </main>
  );
}
