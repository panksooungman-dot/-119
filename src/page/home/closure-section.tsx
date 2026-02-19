'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { CheckCircle2, ArrowRight, AlertCircle } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const benefits = [
  {
    title: '폐업 절차 일괄 대행',
    description: '사업자 폐업 신고부터 시설 철거까지 한 번에 처리. 복잡한 서류 작업을 대신해드립니다.',
  },
  {
    title: '폐업지원금 안내',
    description: '정부 희망리턴패키지, 소상공인 폐업 지원금 등 받을 수 있는 지원금을 안내해드립니다.',
  },
  {
    title: '철거 비용 최소화',
    description: '금속·스크랩 자재를 정산 처리하여 철거 비용에서 차감. 실제 부담 비용을 줄여드립니다.',
  },
  {
    title: '신속한 원상복구',
    description: '임대차 계약 종료 기한에 맞춘 빠른 원상복구 시공. 보증금 손실 없이 마무리합니다.',
  },
]

const steps = [
  { step: '01', label: '무료 상담', desc: '현장 상황과 업종 파악' },
  { step: '02', label: '지원금 확인', desc: '받을 수 있는 지원금 안내' },
  { step: '03', label: '철거 진행', desc: '스크랩 정산 포함 시공' },
  { step: '04', label: '원상복구 완료', desc: '사진 기록 제공' },
]

export default function ClosureSection() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const els = sectionRef.current?.querySelectorAll('.closure-anim')
    if (!els) return

    gsap.fromTo(
      els,
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.7,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
        },
      }
    )
  }, [])

  return (
    <section id="closure" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto" ref={sectionRef}>

        {/* Header */}
        <div className="closure-anim mb-14">
          <div className="inline-flex items-center gap-2 bg-orange-50 border border-orange-200 rounded-full px-4 py-1.5 mb-4">
            <AlertCircle size={14} className="text-orange-500" />
            <span className="text-orange-600 text-xs font-bold">폐업을 고민 중이시라면</span>
          </div>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <h2 className="text-3xl md:text-5xl font-black text-gray-900 leading-tight">
              폐업지원금 +<br />
              <span className="text-orange-500">철거 비용 절감</span>
              <br />
              한 번에 해결
            </h2>
            <p className="text-gray-500 text-base max-w-sm leading-relaxed">
              폐업 시 받을 수 있는 정부 지원금을 놓치지 마세요.
              경기금속.철거가 지원금 안내부터 철거까지 원스톱으로 도와드립니다.
            </p>
          </div>
        </div>

        {/* Main content grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-14">

          {/* Image */}
          <div className="closure-anim relative overflow-hidden rounded-2xl">
            <img
              src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800&q=80"
              alt="폐업 원상복구"
              className="w-full h-80 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-900/70 via-transparent to-transparent rounded-2xl" />
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <p className="text-xs font-bold text-orange-400 mb-1">실제 사례</p>
              <p className="text-lg font-black">인천 부평구 음식점 폐업 철거</p>
              <p className="text-sm text-gray-300 mt-1">스크랩 정산 후 실 부담 비용 40% 절감</p>
            </div>
          </div>

          {/* Benefits */}
          <div className="closure-anim space-y-4">
            {benefits.map((b) => (
              <div key={b.title} className="flex gap-4 p-4 rounded-xl bg-gray-50 hover:bg-orange-50 transition-colors group">
                <CheckCircle2 size={20} className="text-orange-500 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-black text-gray-900 mb-1 group-hover:text-orange-600 transition-colors">{b.title}</h3>
                  <p className="text-xs text-gray-500 leading-relaxed">{b.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Process steps */}
        <div className="closure-anim bg-gray-950 rounded-2xl p-8">
          <p className="text-orange-400 text-xs font-bold tracking-widest uppercase mb-6">폐업 지원 프로세스</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {steps.map((s, i) => (
              <div key={s.step} className="flex items-start gap-3">
                <div className="flex flex-col items-center">
                  <div className="w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center text-white text-xs font-black flex-shrink-0">
                    {s.step}
                  </div>
                  {i < steps.length - 1 && (
                    <div className="hidden md:block w-px h-full bg-gray-700 mt-2" />
                  )}
                </div>
                <div className="pt-1">
                  <p className="text-white text-sm font-black">{s.label}</p>
                  <p className="text-gray-400 text-xs mt-0.5">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="closure-anim mt-8 text-center">
          <a
            href="/closure-fund"
            className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-black px-10 py-4 rounded-full text-base transition-all duration-200 hover:scale-105 shadow-lg shadow-orange-200"
          >
            폐업지원금 자세히 보기 <ArrowRight size={16} />
          </a>
          <p className="text-gray-400 text-xs mt-3">상담 후 지원 가능한 금액을 안내해드립니다</p>
        </div>

      </div>
    </section>
  )
}
