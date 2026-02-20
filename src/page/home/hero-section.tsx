'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { gsap } from 'gsap'
import { Phone, ChevronDown } from 'lucide-react'
import { companyInfo } from '@/state/company'

export default function HeroSection() {
  const headlineRef = useRef<HTMLHeadingElement>(null)
  const subRef = useRef<HTMLParagraphElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)
  const overlayRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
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
  }, [])

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background YouTube Video */}
      <div className="absolute inset-0 overflow-hidden">
        <iframe
          src="https://www.youtube.com/embed/S95uqnd-7EU?start=10&autoplay=1&mute=1&loop=1&playlist=S95uqnd-7EU&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1&cc_load_policy=0&iv_load_policy=3"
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
        {/* Bottom gradient to hide subtitles */}
        <div className="absolute bottom-0 left-0 right-0 h-50 bg-gradient-to-t from-gray-950 via-gray-950/80 to-transparent pointer-events-none" />
      </div>

      {/* Dark overlay */}
      <div ref={overlayRef} className="absolute inset-0 bg-gray-950" />

      {/* Orange accent line */}
      <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-orange-500" />

      <div className="relative z-10 text-center text-white px-6 max-w-5xl mx-auto">
        <div className="inline-block bg-orange-500 text-white text-xs font-bold tracking-widest px-4 py-1.5 mb-6 uppercase">
          전문 철거 · 금속 처리
        </div>

        <h1
          ref={headlineRef}
          className="text-4xl md:text-6xl lg:text-7xl font-black leading-tight mb-6"
          style={{ textShadow: '0 4px 20px rgba(0,0,0,0.5)' }}
        >
          안전하고 신속한 철거,
          <br />
          <span className="text-orange-400">{companyInfo.name}</span>
        </h1>

        <p
          ref={subRef}
          className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed"
        >
          {companyInfo.subSlogan}
        </p>

        <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/application"
            className="flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold px-8 py-4 text-base transition-all duration-200 hover:scale-105"
          >
            <Phone size={18} />
            3초만에 견적문의
          </Link>
          <a
            href="#contact"
            className="flex items-center justify-center gap-2 border-2 border-white text-white hover:bg-white hover:text-gray-900 font-bold px-8 py-4 text-base transition-all duration-200"
          >
            무료 견적 문의
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white opacity-60 animate-bounce">
        <ChevronDown size={28} />
      </div>
    </section>
  )
}
