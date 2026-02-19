'use client'

import HeroSection from './hero-section'
import StatsSection from './stats-section'
import ServicesSection from './services-section'
import PortfolioSection from './portfolio-section'
import ProcessSection from './process-section'
import CtaBanner from './cta-banner'
import AboutSection from './about-section'
import ContactSection from './contact-section'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <ServicesSection />
      <PortfolioSection />
      <ProcessSection />
      <CtaBanner />
      <AboutSection />
      <ContactSection />
    </>
  )
}
