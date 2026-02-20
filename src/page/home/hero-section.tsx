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
        src="https://www.youtube.com/embed/R-e5AnlOFZk?autoplay=1&mute=1&loop=1&playlist=R-e5AnlOFZk&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1"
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

      <div className="relative z-10 text-center text-white px-6 max-w-7xl mx-auto">
        {/* Badge */}
        <div className="inline-block bg-orange-500 text-white text-xs font-bold tracking-widest px-5 py-2 mb-8 uppercase rounded-full shadow-lg">
          인천·경기 NO.1 철거 전문
        </div>

        {/* Main Headline */}
        <h1
          ref={headlineRef}
          className="text-5xl md:text-7xl lg:text-8xl font-black leading-tight mb-8"
          style={{ textShadow: '0 4px 30px rgba(0,0,0,0.8)' }}
        >
          20년 경력으로 쌓은 신뢰,
          <br />
          <span className="text-orange-400">평균 25% 저렴한</span> 철거 전문가
        </h1>

        {/* Subheadline */}
        <p
          ref={subRef}
          className="text-2xl md:text-3xl text-gray-100 mb-12 max-w-4xl mx-auto leading-relaxed font-bold"
          style={{ textShadow: '0 2px 10px rgba(0,0,0,0.6)' }}
        >
          안전하고 신속한 시공으로 3,800건 이상의 신뢰를 받았습니다
        </p>

        {/* CTA Buttons */}
        <div ref={ctaRef} className="flex flex-col sm:flex-row gap-5 justify-center mb-16">
          <a
            href={`tel:${companyInfo.phone}`}
            className="group flex items-center justify-center gap-3 bg-orange-500 hover:bg-orange-600 text-white font-black px-12 py-6 text-xl rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-2xl shadow-xl"
          >
            <Phone size={24} className="group-hover:rotate-12 transition-transform" />
            바로 전화 문의
          </a>
          <Link
            href="/application"
            className="group flex items-center justify-center gap-3 bg-white text-gray-900 hover:bg-gray-50 font-black px-12 py-6 text-xl rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-2xl shadow-xl"
          >
            최저가 견적 무료 신청
            <ChevronDown size={20} className="rotate-[-90deg] group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
          <div className="bg-white/5 backdrop-blur-md border-2 border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:border-orange-400/50 transition-all duration-300">
            <p className="text-4xl md:text-5xl font-black text-orange-400 mb-2">3,800+</p>
            <p className="text-sm md:text-base text-gray-200 font-semibold">누적 시공 건수</p>
          </div>
          <div className="bg-white/5 backdrop-blur-md border-2 border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:border-orange-400/50 transition-all duration-300">
            <p className="text-4xl md:text-5xl font-black text-orange-400 mb-2">20년+</p>
            <p className="text-sm md:text-base text-gray-200 font-semibold">철거 전문 경력</p>
          </div>
          <div className="bg-white/5 backdrop-blur-md border-2 border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:border-orange-400/50 transition-all duration-300">
            <p className="text-4xl md:text-5xl font-black text-orange-400 mb-2">98%</p>
            <p className="text-sm md:text-base text-gray-200 font-semibold">고객 만족도</p>
          </div>
          <div className="bg-white/5 backdrop-blur-md border-2 border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:border-orange-400/50 transition-all duration-300">
            <p className="text-4xl md:text-5xl font-black text-orange-400 mb-2">45명</p>
            <p className="text-sm md:text-base text-gray-200 font-semibold">전문 인력</p>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/80 animate-bounce">
        <ChevronDown size={32} strokeWidth={3} />
      </div>
    </section>
  )
}
