import { Navigation } from './components/Navigation';
import { HeroSection } from './components/HeroSection';
import { QuickLinks } from './components/QuickLinks';
import { MarqueeSection } from './components/MarqueeSection';
import { ImpactNumbers } from './components/ImpactNumbers';
import { IncubationSection } from './components/IncubationSection';
import { StartupBenefits } from './components/StartupBenefits';
import { IncubatedStartups } from './components/IncubatedStartups';
import { WhatsNew } from './components/WhatsNew';
import { BridgingGap } from './components/BridgingGap';
import { AcademiaPartners } from './components/AcademiaPartners';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <HeroSection />
      <QuickLinks />
      <MarqueeSection />
      <ImpactNumbers />
      <IncubationSection />
      <StartupBenefits />
      <IncubatedStartups />
      <WhatsNew />
      <BridgingGap />
      <AcademiaPartners />
      <Footer />
    </div>
  );
}