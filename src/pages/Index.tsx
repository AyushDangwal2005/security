import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { HowItWorks } from '@/components/HowItWorks';
import { ScannerSection } from '@/components/ScannerSection';
import { FullSystemArchitecture } from '@/components/FullSystemArchitecture';
import { RealtimeAlerts } from '@/components/RealtimeAlerts';
import { ThreatRadar } from '@/components/ThreatRadar';
import { ScamQuiz } from '@/components/ScamQuiz';
import { SecurityBulletin } from '@/components/SecurityBulletin';
import { EmergencyResources } from '@/components/EmergencyResources';
import { Footer } from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <HowItWorks />
      <ScannerSection />
      <FullSystemArchitecture />
      <RealtimeAlerts />
      <ThreatRadar />
      <ScamQuiz />
      <SecurityBulletin />
      <EmergencyResources />
      <Footer />
    </div>
  );
};

export default Index;
