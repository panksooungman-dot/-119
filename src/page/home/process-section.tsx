'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Phone, MapPin, FileCheck, ShieldCheck } from 'lucide-react'
import { process } from '@/state/company'

gsap.registerPlugin(ScrollTrigger)

const iconMap: Record<string, React.ElementType> = {
  'phone': Phone,
  'map-pin': MapPin,
  'file-check': FileCheck,
  'shield-check': ShieldCheck,
}

export default function ProcessSection() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const items = sectionRef.current?.querySelectorAll('.process-item')
    if (!items) return

    gsap.fromTo(
      items,
      { x: -50, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 0.7,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
        },
      }
    )

    // Animate the connecting line
    const line = sectionRef.current?.querySelector('.process-line')
    if (line) {
      gsap.fromTo(
        line,
        { scaleY: 0 },
        {
          scaleY: 1,
          duration: 1.5,
          ease: 'power2.out',
          transformOrigin: 'top',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
          },
        }
      )
    }
  }, [])

  return (
    <section id="process" className="py-12 md:py-24 px-4 md:px-6 bg-gradient-to-b from-white via-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <p className="text-orange-500 text-xs md:text-sm font-bold tracking-widest uppercase mb-2 md:mb-4">진행절차</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-gray-900 mb-3 md:mb-4 leading-tight px-2">
            4단계로 완성되는 <span className="text-orange-500">안심 철거 서비스</span>
          </h2>
          <p className="text-gray-600 text-base md:text-lg max-w-2xl mx-auto px-2">
            첫 상담부터 마무리까지 체계적인 프로세스로 진행됩니다
          </p>
        </div>

        {/* Process Steps Grid */}
        <div ref={sectionRef} className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {process.map((step) => {
            const Icon = iconMap[step.icon]
            return (
              <div
                key={step.step}
                className="process-item bg-white rounded-xl md:rounded-2xl p-6 md:p-8 shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-gray-100 hover:border-orange-200 group"
              >
                {/* Step Number - Large */}
                <div className="flex items-start gap-4 md:gap-6 mb-4 md:mb-6">
                  <div className="flex-shrink-0">
                    <div className="text-6xl md:text-7xl lg:text-8xl font-black text-orange-500/10 group-hover:text-orange-500/20 transition-colors leading-none">
                      {step.step}
                    </div>
                  </div>
                  <div className="flex-1 pt-2 md:pt-3">
                    <div className="flex items-center gap-2 md:gap-3 mb-2 md:mb-3">
                      <div className="w-10 h-10 md:w-12 md:h-12 bg-orange-500 rounded-lg md:rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Icon size={20} className="text-white md:w-6 md:h-6" />
                      </div>
                      <span className="text-xs md:text-sm font-black text-orange-500 tracking-wider">STEP {step.step}</span>
                    </div>
                    <h3 className="text-xl md:text-2xl font-black text-gray-900 mb-2 md:mb-3 group-hover:text-orange-500 transition-colors">
                      {step.title}
                    </h3>
                    <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>

                {/* Bottom Border Accent */}
                <div className="h-1 bg-gradient-to-r from-orange-500 to-orange-300 rounded-full w-0 group-hover:w-full transition-all duration-500"></div>
              </div>
            )
          })}
        </div>

        {/* 경기금속.철거업체의 약속 섹션 */}
        <div className="mt-12 md:mt-24 bg-gradient-to-b from-gray-100 to-white -mx-4 md:-mx-6 px-4 md:px-6 py-12 md:py-16 rounded-2xl md:rounded-3xl">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-black text-gray-900 mb-2 md:mb-3 px-2">
              경기금속.철거업체의 <span className="text-orange-500">약속</span>
            </h2>
            <p className="text-gray-600 text-sm md:text-base px-2">
              첫 견적부터 마무리까지 책임감 있게 처리하겠습니다.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 max-w-5xl mx-auto">
            {/* Card 01 */}
            <div className="bg-white p-4 md:p-6 rounded-lg md:rounded-xl border-2 border-orange-100 shadow-sm hover:shadow-md transition-shadow">
              <span className="text-2xl md:text-3xl font-black text-orange-500">01</span>
              <h3 className="text-base md:text-lg font-bold text-gray-900 mt-2 mb-2">
                <span className="text-orange-500">추가요금 없음</span>
              </h3>
              <p className="text-gray-600 text-xs md:text-sm leading-relaxed">
                방문 견적 내에서 정직하게 시공하며, 고객님의 동의 없는 추가요금은 일절 발생하지 않습니다.
              </p>
            </div>

            {/* Card 02 */}
            <div className="bg-white p-4 md:p-6 rounded-lg md:rounded-xl border-2 border-orange-100 shadow-sm hover:shadow-md transition-shadow">
              <span className="text-2xl md:text-3xl font-black text-orange-500">02</span>
              <h3 className="text-base md:text-lg font-bold text-gray-900 mt-2 mb-2">
                <span className="text-orange-500">전문 시공 보장</span>
              </h3>
              <p className="text-gray-600 text-xs md:text-sm leading-relaxed">
                시공자격, 시공장비, 전문인력을 갖추고 저렴한 견적과 완성도 높은 작업을 책임집니다.
              </p>
            </div>

            {/* Card 03 */}
            <div className="bg-white p-4 md:p-6 rounded-lg md:rounded-xl border-2 border-orange-100 shadow-sm hover:shadow-md transition-shadow">
              <span className="text-2xl md:text-3xl font-black text-orange-500">03</span>
              <h3 className="text-base md:text-lg font-bold text-gray-900 mt-2 mb-2">
                <span className="text-orange-500">1:1 전담 매니저</span>
              </h3>
              <p className="text-gray-600 text-xs md:text-sm leading-relaxed">
                계약부터 시공 마무리, 사후 A/S까지 한순간도 놓치지 않고 전담 매니저가 함께합니다.
              </p>
            </div>

            {/* Card 04 */}
            <div className="bg-white p-4 md:p-6 rounded-lg md:rounded-xl border-2 border-orange-100 shadow-sm hover:shadow-md transition-shadow">
              <span className="text-2xl md:text-3xl font-black text-orange-500">04</span>
              <h3 className="text-base md:text-lg font-bold text-gray-900 mt-2 mb-2">
                <span className="text-orange-500">폐업지원금 600만원</span>
              </h3>
              <p className="text-gray-600 text-xs md:text-sm leading-relaxed">
                정부 지원금 신청 처리 절차부터 수령까지 전 과정을 책임집니다.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
