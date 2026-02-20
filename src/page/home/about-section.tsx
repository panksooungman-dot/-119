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
    <section id="about" className="py-24 px-6 bg-gradient-to-b from-gray-950 to-gray-900 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto" ref={sectionRef}>
        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <div>
            <p className="about-anim text-orange-400 text-sm font-bold tracking-widest uppercase mb-3">ABOUT US</p>
            <h2 className="about-anim text-4xl md:text-5xl font-black leading-tight mb-6">
              인천·경기 지역<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">최고의 철거 전문팀</span>
            </h2>
            <p className="about-anim text-gray-300 text-lg leading-relaxed mb-3 font-semibold">
              {companyInfo.name}
            </p>
            <p className="about-anim text-gray-400 text-base leading-relaxed mb-8">
              20년 이상의 풍부한 경험을 바탕으로 건물 철거, 인테리어 철거, 금속 스크랩 처리까지 모든 철거 분야에서 전문성을 인정받고 있습니다. 무료 견적, 합리적인 가격, 신속한 대응으로 고객 만족을 최우선으로 합니다.
            </p>

            {/* 강조 통계 박스 */}
            <div className="about-anim grid grid-cols-3 gap-3 mb-8 p-5 bg-gradient-to-br from-orange-500/20 to-orange-600/10 rounded-2xl border border-orange-500/30">
              <div className="text-center">
                <p className="text-3xl font-black text-orange-400 mb-1">3,800+</p>
                <p className="text-xs text-gray-400">누적 시공</p>
              </div>
              <div className="text-center border-x border-white/10">
                <p className="text-3xl font-black text-orange-400 mb-1">20+</p>
                <p className="text-xs text-gray-400">년 경력</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-black text-orange-400 mb-1">98%</p>
                <p className="text-xs text-gray-400">만족도</p>
              </div>
            </div>

            <div className="about-anim grid grid-cols-1 sm:grid-cols-2 gap-3">
              {reasons.map((reason, idx) => (
                <div
                  key={reason.title}
                  className="bg-gray-900/50 backdrop-blur-sm p-4 rounded-xl hover:bg-gray-800/60 transition-all border border-gray-800 hover:border-orange-500/30 group"
                >
                  <div className="flex items-start gap-2.5 mb-1.5">
                    <CheckCircle2 size={16} className="text-orange-500 flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                    <h3 className="text-sm font-black leading-tight text-white">{reason.title}</h3>
                  </div>
                  <p className="text-xs text-gray-400 leading-relaxed pl-6">{reason.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Image collage */}
          <div className="about-anim relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="h-52 overflow-hidden rounded-2xl shadow-xl relative group">
                  <img
                    src="https://images.unsplash.com/photo-1590496793929-36417d3117de?w=400&q=80"
                    alt="시공 현장 1"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="h-40 overflow-hidden rounded-2xl shadow-xl relative group">
                  <img
                    src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80"
                    alt="시공 현장 2"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </div>
              <div className="space-y-4 mt-10">
                <div className="h-40 overflow-hidden rounded-2xl shadow-xl relative group">
                  <img
                    src="https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=400&q=80"
                    alt="시공 현장 3"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="h-52 overflow-hidden rounded-2xl shadow-xl relative group">
                  <img
                    src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&q=80"
                    alt="시공 현장 4"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </div>
            </div>
            {/* Orange corner accent - enhanced */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gradient-to-br from-orange-500 to-orange-600 -z-10 rounded-3xl opacity-80 blur-sm" />
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-gradient-to-br from-orange-600 to-orange-700 -z-10 rounded-full opacity-60 blur-md" />
          </div>
        </div>
      </div>
    </section>
  )
}
