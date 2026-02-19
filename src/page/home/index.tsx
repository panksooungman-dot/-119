'use client'

import HeroSection from './hero-section'
import StatsSection from './stats-section'
import ServicesSection from './services-section'
import PortfolioSection from './portfolio-section'
import ProcessSection from './process-section'
import CtaBanner from './cta-banner'
import AboutSection from './about-section'
import ContactSection from './contact-section'
import FloatingMenu from './floating-menu'
import ClosureSection from './closure-section'

export default function HomePage() {
  return (
    <>
      <FloatingMenu />
      <HeroSection />
      <StatsSection />
      <ServicesSection />
      <PortfolioSection />
      <ProcessSection />
      <ClosureSection />
      <CtaBanner />
      <AboutSection />
      <ContactSection />
    </>
  )
}
