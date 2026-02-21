'use client'

import HeroSection from './hero-section'
import StatsSection from './stats-section'
import ServicesSection from './services-section'
import PortfolioSection from './portfolio-section'
import LiveInquirySection from './live-inquiry-section'
import ProcessSection from './process-section'
import ContactSection from './contact-section'
import ClosureSection from './closure-section'
import FloatingInquiryForm from './floating-inquiry-form'
import FloatingMenu from './floating-menu'

export default function HomePage() {
  return (
    <>
      <FloatingMenu />
      <HeroSection />
      <StatsSection />
      <ServicesSection />
      <PortfolioSection />
      <LiveInquirySection />
      <ProcessSection />
      <ClosureSection />
      <ContactSection />
      <FloatingInquiryForm />
    </>
  )
}
