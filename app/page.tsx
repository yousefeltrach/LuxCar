
export { Header } from "@/components/site/Header";
export { Logo } from "@/components/site/Logo";
export { HeroSection } from "@/components/site/HeroSection";
export { TrustStrip } from "@/components/site/TrustStrip";
export { StatsSection } from "@/components/site/StatsSection";
export { FleetSection } from "@/components/site/FleetSection";
export { HowItWorks } from "@/components/site/HowItWorks";
export { DestinationsSection } from "@/components/site/DestinationsSection";
export { WhyChooseUs } from "@/components/site/WhyChooseUs";
export { TrustedBrands } from "@/components/site/TrustedBrands";
export { PaymentSection } from "@/components/site/PaymentSection";
export { FAQSection } from "@/components/site/FAQSection";
export { CTASection } from "@/components/site/CTASection";
export { Footer } from "@/components/site/Footer";
export { MobileNav } from "@/components/site/MobileNav";
export { WhatsAppFloat } from "@/components/site/WhatsAppFloat";
export { Preloader } from "@/components/site/Preloader";

import { Header } from "@/components/site/Header";
import { MobileNav } from "@/components/site/MobileNav";
import { Preloader } from "@/components/site/Preloader";
import { WhatsAppFloat } from "@/components/site/WhatsAppFloat";
import  FaqSection  from "@/components/ui/faq";
import { HeroSection } from "@/components/site/HeroSection";
import { TrustStrip } from "@/components/site/TrustStrip";
import { StatsSection } from "@/components/site/StatsSection";
import { FleetSection } from "@/components/site/FleetSection";
import { HowItWorks } from "@/components/site/HowItWorks";
import { DestinationsSection } from "@/components/site/DestinationsSection";
import { WhyChooseUs } from "@/components/site/WhyChooseUs";
import { TrustedBrands } from "@/components/site/TrustedBrands";
import { PaymentSection } from "@/components/site/PaymentSection";
import { CTASection } from "@/components/site/CTASection";
import { Footer } from "@/components/site/Footer";

export default function Home() {
  return (
    <>
      <Preloader />
      <Header />
      <MobileNav />
      <WhatsAppFloat />
      <main className="flex-1 pt-16 md:pt-20">
        <HeroSection />
        <TrustStrip />
        <StatsSection />
        <FleetSection />
        <HowItWorks />
        <DestinationsSection />
        <WhyChooseUs />
        <TrustedBrands />
        <PaymentSection />
        <FaqSection />
        <CTASection />
        <Footer />
      </main>
    </>
  );
}
