import { CaseStudiesSection } from './components/CaseStudiesSection';
import { ContentWorkflowSection } from './components/ContentWorkflowSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { LiveDashboardSection } from './components/LiveDashboardSection';
import { McpIntegrationSection } from './components/McpIntegrationSection';
import { Navbar } from './components/Navbar';
import { PlatformCardsSection } from './components/PlatformCardsSection';
import { PricingSection } from './components/PricingSection';
import { GrowthComparison } from './components/GrowthComparison';
import { LanguageProvider } from './i18n/LanguageContext';

function AppContent() {
  return (
    <div className="min-h-screen flex flex-col bg-[#06030d] text-white">
      <Navbar />

      <main className="flex-1">
        <HeroSection />
        <PlatformCardsSection />
        <ContentWorkflowSection />
        <LiveDashboardSection />
        <McpIntegrationSection />
        <CaseStudiesSection />
        <GrowthComparison />
        <PricingSection />
        <FaqSection />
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
