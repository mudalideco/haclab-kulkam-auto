import { Header } from '@/components/sections/Header'
import { HeroSection } from '@/components/sections/HeroSection'
import { PainPointSection } from '@/components/sections/PainPointSection'
import { MobileVanSection } from '@/components/sections/MobileVanSection'
import { ServicesGrid } from '@/components/sections/ServicesGrid'
import { DiagnosticsSection } from '@/components/sections/DiagnosticsSection'
import { BrandsSection } from '@/components/sections/BrandsSection'
import { WhyUsSection } from '@/components/sections/WhyUsSection'
import { StatsSection } from '@/components/sections/StatsSection'
import { AboutSection } from '@/components/sections/AboutSection'
import { TestimonialsSection } from '@/components/sections/TestimonialsSection'
import { WarrantySection } from '@/components/sections/WarrantySection'
import { ServiceAreasSection } from '@/components/sections/ServiceAreasSection'
import { FAQSection } from '@/components/sections/FAQSection'
import { EmergencyCTASection } from '@/components/sections/EmergencyCTASection'
import { FinalCTASection } from '@/components/sections/FinalCTASection'
import { Footer } from '@/components/sections/Footer'

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <PainPointSection />
        <MobileVanSection />
        <ServicesGrid />
        <DiagnosticsSection />
        <BrandsSection />
        <StatsSection />
        <WhyUsSection />
        <AboutSection />
        <TestimonialsSection />
        <WarrantySection />
        <ServiceAreasSection />
        <FAQSection />
        <EmergencyCTASection />
        <FinalCTASection />
      </main>
      <Footer />
    </>
  )
}
