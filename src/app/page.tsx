import Header from "@/components/Header";
import ScrollReveal from "@/components/ScrollReveal";
import LogoCloud from "@/components/LogoCloud";
import BenefitsSection from "@/components/BenefitsSection";
import SpecificationsTable from "@/components/SpecificationsTable";
import TestimonialSection from "@/components/TestimonialSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import HeroImage from "@/components/HeroImage";
import CenteredCTA from "@/components/CenteredCTA";

export default function Home() {
  return (
    <>
      <Header />
      <ScrollReveal>
        <LogoCloud />
      </ScrollReveal>
      <ScrollReveal>
        <BenefitsSection />
      </ScrollReveal>
      <ScrollReveal delay={0.1}>
        <SpecificationsTable />
      </ScrollReveal>
      <ScrollReveal>
        <TestimonialSection />
      </ScrollReveal>
      <ScrollReveal>
        <HowItWorksSection />
      </ScrollReveal>
      <ScrollReveal>
        <HeroImage />
      </ScrollReveal>
      <ScrollReveal>
        <CenteredCTA />
      </ScrollReveal>
    </>
  );
}
