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
      {/* Background image */}
      <img
        src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=1920&q=85"
        alt="철거 현장"
        className="absolute inset-0 w-full h-full object-cover"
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
          20년 경력으로 쌓은 신뢰,
          <br />
          <span className="text-orange-400">평균 25% 저렴한</span> 철거 전문가
        </h1>

        <p
          ref={subRef}
          className="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto leading-relaxed font-semibold"
        >
          안전하고 신속한 시공으로 3,800건 이상의 신뢰를 받았습니다
        </p>

        {/* Stats */}
        <div ref={ctaRef} className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10 max-w-4xl mx-auto">
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg p-4">
            <p className="text-3xl md:text-4xl font-black text-orange-400 mb-1">3,800+</p>
            <p className="text-xs md:text-sm text-gray-300">누적 시공 건수</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg p-4">
            <p className="text-3xl md:text-4xl font-black text-orange-400 mb-1">20년+</p>
            <p className="text-xs md:text-sm text-gray-300">철거 전문 경력</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg p-4">
            <p className="text-3xl md:text-4xl font-black text-orange-400 mb-1">98%</p>
            <p className="text-xs md:text-sm text-gray-300">고객 만족도</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg p-4">
            <p className="text-3xl md:text-4xl font-black text-orange-400 mb-1">45명</p>
            <p className="text-xs md:text-sm text-gray-300">전문 인력</p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={`tel:${companyInfo.phone}`}
            className="flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-black px-10 py-5 text-lg rounded-lg transition-all duration-200 hover:scale-105 shadow-xl"
          >
            <Phone size={22} />
            바로 전화 문의
          </a>
          <Link
            href="/application"
            className="flex items-center justify-center gap-2 bg-white text-gray-900 hover:bg-gray-100 font-black px-10 py-5 text-lg rounded-lg transition-all duration-200 hover:scale-105 shadow-xl"
          >
            최저가 견적 무료 신청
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
