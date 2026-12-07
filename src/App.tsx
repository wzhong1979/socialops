import { useRef, useState } from 'react';
import { CaseStudiesSection } from './components/CaseStudiesSection';
import { ConsultationSection } from './components/ConsultationSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { LiveDashboardSection } from './components/LiveDashboardSection';
import { Navbar } from './components/Navbar';
import { PlatformCardsSection } from './components/PlatformCardsSection';
import { PricingSection } from './components/PricingSection';
import { LanguageProvider } from './i18n/LanguageContext';

function AppContent() {
  const [preselectedChannel, setPreselectedChannel] = useState<string | null>(
    null
  );
  const [preselectedNote, setPreselectedNote] = useState<string | null>(null);
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  const scrollToConsultation = () => {
    const el = document.getElementById('consultation');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    window.setTimeout(() => {
      nameInputRef.current?.focus({ preventScroll: true });
    }, 320);
  };

  const handleSelectChannelForBrief = (channelName: string) => {
    setPreselectedChannel(channelName);
    scrollToConsultation();
  };

  const handleConsultWithNote = (contextNote: string) => {
    setPreselectedNote(contextNote);
    scrollToConsultation();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#06030d] text-white">
      <Navbar onConsultClick={scrollToConsultation} />

      <main className="flex-1">
        <HeroSection onConsultClick={scrollToConsultation} />
        <PlatformCardsSection onSelectPlatform={handleSelectChannelForBrief} />
        <LiveDashboardSection />
        <CaseStudiesSection onConsultWithCase={handleConsultWithNote} />
        <PricingSection onSelectPlan={handleConsultWithNote} />
        <FaqSection />
        <ConsultationSection
          preselectedChannel={preselectedChannel}
          preselectedNote={preselectedNote}
          nameInputRef={nameInputRef}
        />
      </main>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}
