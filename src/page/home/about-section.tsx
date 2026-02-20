'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { CheckCircle2 } from 'lucide-react'
import { companyInfo, reasons } from '@/state/company'

gsap.registerPlugin(ScrollTrigger)

export default function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const els = sectionRef.current?.querySelectorAll('.about-anim')
    if (!els) return

    gsap.fromTo(
      els,
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
        },
      }
    )
  }, [])

  return (
    <section id="about" className="py-24 px-6 bg-gray-950 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto" ref={sectionRef}>
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <p className="about-anim text-orange-400 text-sm font-bold tracking-widest uppercase mb-3">회사소개</p>
            <h2 className="about-anim text-3xl md:text-5xl font-black leading-tight mb-6">
              인천·경기 지역
              <br />
              <span className="text-orange-400">최고의 철거 전문팀</span>
            </h2>
            <p className="about-anim text-gray-400 text-base leading-relaxed mb-8">
              {companyInfo.name}은 20년 이상의 풍부한 경험을 바탕으로 건물 철거, 인테리어 철거, 금속 스크랩 처리까지 모든 철거 분야에서 전문성을 인정받고 있습니다. 무료 견적, 합리적인 가격, 신속한 대응으로 고객 만족을 최우선으로 합니다.
            </p>
            <div className="about-anim grid grid-cols-1 sm:grid-cols-2 gap-3">
              {reasons.map((reason) => (
                <div key={reason.title} className="bg-gray-900 p-4 rounded-lg hover:bg-gray-800 transition-colors">
                  <div className="flex items-start gap-2.5 mb-1.5">
                    <CheckCircle2 size={16} className="text-orange-500 flex-shrink-0 mt-0.5" />
                    <h3 className="text-sm font-black leading-tight">{reason.title}</h3>
                  </div>
                  <p className="text-xs text-gray-400 leading-relaxed pl-6">{reason.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Image collage */}
          <div className="about-anim relative">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-3">
                <div className="h-52 overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1590496793929-36417d3117de?w=400&q=80"
                    alt="시공 현장 1"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="h-36 overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80"
                    alt="시공 현장 2"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
              <div className="space-y-3 mt-8">
                <div className="h-36 overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=400&q=80"
                    alt="시공 현장 3"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="h-52 overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&q=80"
                    alt="시공 현장 4"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
            </div>
            {/* Orange corner accent */}
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-orange-500 -z-10" />
          </div>
        </div>
      </div>
    </section>
  )
}
