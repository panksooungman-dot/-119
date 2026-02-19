'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Phone, ArrowRight } from 'lucide-react'
import { companyInfo } from '@/state/company'

gsap.registerPlugin(ScrollTrigger)

export default function CtaBanner() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const els = sectionRef.current?.querySelectorAll('.cta-anim')
    if (!els) return

    gsap.fromTo(
      els,
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 85%',
        },
      }
    )
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative py-20 px-6 overflow-hidden"
    >
      {/* Background */}
      <img
        src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1600&q=80"
        alt="배경"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-orange-600/90" />

      <div className="relative z-10 max-w-4xl mx-auto text-center text-white">
        <h2 className="cta-anim text-3xl md:text-5xl font-black mb-4 leading-tight">
          지금 바로 무료 견적을 받아보세요
        </h2>
        <p className="cta-anim text-orange-100 text-base md:text-lg mb-8 max-w-2xl mx-auto">
          현장 방문 견적은 완전 무료입니다. 전화 한 통으로 빠르게 해결하세요.
        </p>
        <div className="cta-anim flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/application"
            className="inline-flex items-center justify-center gap-2 bg-white text-orange-600 font-black px-8 py-4 text-base hover:bg-orange-50 transition-colors"
          >
            <Phone size={18} />
            3초만에 견적문의
          </Link>
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 border-2 border-white text-white font-bold px-8 py-4 text-base hover:bg-white/10 transition-colors"
          >
            온라인 문의 <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  )
}
