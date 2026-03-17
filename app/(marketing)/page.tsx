import { HeroSection } from "@/components/marketing/hero-section"
import { HowItWorksSection } from "@/components/marketing/how-it-works-section"
import { FeaturedFarmsCarousel } from "@/components/marketing/featured-farms-carousel"
import { BenefitsSection } from "@/components/marketing/benefits-section"
import { TestimonialsSection } from "@/components/marketing/testimonials-section"
import { CtaSection } from "@/components/marketing/cta-section"

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <HowItWorksSection />
      <FeaturedFarmsCarousel />
      <BenefitsSection />
      <TestimonialsSection />
      <CtaSection />
    </>
  )
}
