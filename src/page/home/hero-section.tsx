'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { gsap } from 'gsap'
import { Phone, ChevronDown } from 'lucide-react'
import { companyInfo } from '@/state/company'

export default function HeroSection() {
  const headlineRef = useRef<HTMLHeadingElement>(null)
  const subRef = useRef<HTMLParagraphElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)
  const overlayRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    // Detect mobile device
    setIsMobile(/iPhone|iPad|iPod|Android/i.test(navigator.userAgent))

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

    tl.fromTo(overlayRef.current, { opacity: 1 }, { opacity: 0.55, duration: 1.2 })
      .fromTo(
        headlineRef.current,
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 1 },
        '-=0.6'
      )
      .fromTo(
        subRef.current,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8 },
        '-=0.5'
      )
      .fromTo(
        ctaRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7 },
        '-=0.4'
      )

    // Force video play on mobile
    if (videoRef.current && !isMobile) {
      videoRef.current.play().catch(() => {
        // Autoplay blocked, will try again on user interaction
      })
    }
  }, [])

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Video */}
      <div className="absolute inset-0 overflow-hidden">
        {isMobile ? (
          // Mobile: Use YouTube iframe
          <iframe
            src="https://www.youtube.com/embed/JeI7UO-jw-o?autoplay=1&mute=1&loop=1&playlist=JeI7UO-jw-o&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1&cc_load_policy=0&iv_load_policy=3"
            allow="autoplay; encrypted-media"
            className="absolute pointer-events-none"
            style={{
              width: '177.77vh',
              height: '56.25vw',
              minHeight: '100%',
              minWidth: '100%',
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -58%) scale(1.3)',
            }}
          />
        ) : (
          // Desktop: Use local video file
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            className="absolute pointer-events-none object-cover w-full h-full"
            style={{
              objectFit: 'cover',
            }}
          >
            <source src="/hero-video.mp4" type="video/mp4" />
          </video>
        )}
        {/* Bottom gradient */}
        <div className="absolute bottom-0 left-0 right-0 h-50 bg-gradient-to-t from-gray-950 via-gray-950/80 to-transparent pointer-events-none" />
      </div>

      {/* Dark overlay */}
      <div ref={overlayRef} className="absolute inset-0 bg-gray-950" />

      {/* Orange accent line */}
      <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-orange-500" />

      <div className="relative z-10 text-center text-white px-4 md:px-6 max-w-6xl mx-auto">
        <div className="inline-block bg-orange-500 text-white text-xs md:text-sm font-bold tracking-widest px-3 md:px-5 py-1.5 md:py-2 mb-4 md:mb-8 uppercase rounded">
          전문 철거 · 금속 처리
        </div>

        <h1
          ref={headlineRef}
          className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl xl:text-8xl font-black leading-tight mb-4 md:mb-8"
          style={{ textShadow: '0 4px 20px rgba(0,0,0,0.5)' }}
        >
          안전하고 신속한 철거,
          <br />
          <span className="text-orange-500">{companyInfo.name}</span>
        </h1>

        <p
          ref={subRef}
          className="text-base md:text-xl lg:text-2xl text-gray-200 mb-6 md:mb-12 max-w-3xl mx-auto leading-relaxed font-medium px-2"
        >
          {companyInfo.subSlogan}
        </p>

        <div ref={ctaRef} className="flex flex-col sm:flex-row gap-3 md:gap-5 justify-center">
          <Link
            href="/application"
            className="flex items-center justify-center gap-2 md:gap-3 bg-orange-500 hover:bg-orange-600 text-white font-black px-6 md:px-10 py-3 md:py-5 text-base md:text-lg transition-all duration-200 hover:scale-105 shadow-xl rounded-lg"
          >
            <Phone size={18} className="md:w-[22px] md:h-[22px]" />
            3초만에 견적문의
          </Link>
          <a
            href="#contact"
            className="flex items-center justify-center gap-2 md:gap-3 border-2 border-white text-white hover:bg-white hover:text-gray-900 font-bold px-6 md:px-10 py-3 md:py-5 text-base md:text-lg transition-all duration-200 rounded-lg"
          >
            무료 견적 문의
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-4 md:bottom-8 left-1/2 -translate-x-1/2 text-white opacity-60 animate-bounce">
        <ChevronDown size={24} className="md:w-7 md:h-7" />
      </div>
    </section>
  )
}
