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
      <iframe
        src="https://www.youtube.com/embed/C7hr3cqvzEc?autoplay=1&mute=1&loop=1&playlist=C7hr3cqvzEc&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1"
        allow="autoplay; encrypted-media"
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        style={{
          width: '100vw',
          height: '100vh',
          objectFit: 'cover',
          transform: 'scale(1.5)',
        }}
      />

      {/* Dark overlay */}
      <div ref={overlayRef} className="absolute inset-0 bg-gray-950" />

      {/* Orange accent line */}
      <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-orange-500" />

      <div className="relative z-10 text-center text-white px-6 max-w-6xl mx-auto">
        <div className="inline-block bg-orange-500 text-white text-xs font-bold tracking-widest px-4 py-1.5 mb-6 uppercase rounded-sm">
          인천·경기 NO.1 철거 전문
        </div>

        <h1
          ref={headlineRef}
          className="text-4xl md:text-6xl lg:text-7xl font-black leading-tight mb-6"
          style={{ textShadow: '0 4px 20px rgba(0,0,0,0.5)' }}
        >
          20년 경력, 3,800건 이상 시공
          <br />
          <span className="text-orange-400">안전하고 확실한</span> 철거 전문가
        </h1>

        <p
          ref={subRef}
          className="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto leading-relaxed font-semibold"
        >
          안전한 시공과 합리적인 가격으로 신뢰받는 철거 전문 업체입니다
        </p>

        <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={`tel:${companyInfo.phone}`}
            className="flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-black px-10 py-5 text-lg rounded-lg transition-all duration-200 hover:scale-105 shadow-xl"
          >
            <Phone size={22} />
            바로 전화 문의
          </a>
          <Link
            href="/application"
            className="flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white border-2 border-white/30 font-black px-10 py-5 text-lg rounded-lg transition-all duration-200 hover:scale-105 shadow-xl"
          >
            무료 견적 신청
          </Link>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white opacity-60 animate-bounce">
        <ChevronDown size={28} />
      </div>
    </section>
  )
}
