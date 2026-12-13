import Intro from "@/components/Intro";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import AppDemo from "@/components/AppDemo";
import UnifiedStudyFlow from "@/components/UnifiedStudyFlow";
import SocialProof from "@/components/SocialProof";
import BentoGrid from "@/components/BentoGrid";
import HowItWorks from "@/components/HowItWorks";
import UseCases from "@/components/UseCases";
import Pricing from "@/components/Pricing";
import AssuranceSection from "@/components/AssuranceSection";
import FAQ from "@/components/FAQ";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen w-full min-w-0 overflow-x-clip bg-background text-text-main [&>*]:min-w-0">
      <Header />
      <Hero />
      <Intro />
      <UnifiedStudyFlow />
      <AppDemo />
      <SocialProof />
      <BentoGrid />
      <HowItWorks />
      <UseCases />
      <Pricing />
      <AssuranceSection />
      <FAQ />
      <CTASection />
      <Footer />
    </main>
  );
}
