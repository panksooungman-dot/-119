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
    <section id="process" className="py-24 px-6 bg-gradient-to-b from-white via-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left: Image */}
          <div className="relative">
            <div className="relative overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80"
                alt="철거 진행 과정"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 to-transparent" />
            </div>
            {/* Floating badge */}
            <div className="absolute -right-4 -bottom-4 bg-orange-500 text-white p-6 shadow-xl">
              <p className="text-3xl font-black">20+</p>
              <p className="text-xs font-bold mt-1">년 경력</p>
            </div>
          </div>

          {/* Right: Process steps */}
          <div ref={sectionRef}>
            <p className="text-orange-500 text-sm font-bold tracking-widest uppercase mb-4">진행절차</p>
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-12 leading-tight">
              4단계로 완성되는 <span className="text-orange-500">안심 철거 서비스</span>
            </h2>

            <div className="relative">
              {/* Vertical line */}
              <div className="absolute left-5 top-6 bottom-6 w-0.5 bg-gray-100">
                <div className="process-line absolute inset-0 bg-orange-500" />
              </div>

              <div className="space-y-8">
                {process.map((step) => {
                  const Icon = iconMap[step.icon]
                  return (
                    <div key={step.step} className="process-item flex gap-6 relative">
                      {/* Step circle */}
                      <div className="flex-shrink-0 w-10 h-10 bg-orange-500 flex items-center justify-center z-10">
                        <Icon size={18} className="text-white" />
                      </div>
                      <div className="pt-1.5">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-sm font-black text-orange-500">STEP {step.step}</span>
                        </div>
                        <h3 className="text-xl font-black text-gray-900 mb-2">{step.title}</h3>
                        <p className="text-gray-600 text-base leading-relaxed">{step.description}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>

        {/* 경기금속.철거업체의 약속 섹션 */}
        <div className="mt-24 bg-gradient-to-b from-gray-100 to-white -mx-6 px-6 py-16 rounded-3xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-3">
              경기금속.철거업체의 <span className="text-orange-500">약속</span>
            </h2>
            <p className="text-gray-600 text-base">
              첫 견적부터 마무리까지 책임감 있게 처리하겠습니다.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-4 max-w-5xl mx-auto">
            {/* Card 01 */}
            <div className="bg-white p-6 rounded-xl border-2 border-orange-100 shadow-sm hover:shadow-md transition-shadow">
              <span className="text-3xl font-black text-orange-500">01</span>
              <h3 className="text-lg font-bold text-gray-900 mt-2 mb-2">
                <span className="text-orange-500">추가요금 없음</span>
              </h3>
              <p className="text-gray-600 text-sm">
                방문 견적 내에서 정직하게 시공하며, 고객님의 동의 없는 추가요금은 일절 발생하지 않습니다.
              </p>
            </div>

            {/* Card 02 */}
            <div className="bg-white p-6 rounded-xl border-2 border-orange-100 shadow-sm hover:shadow-md transition-shadow">
              <span className="text-3xl font-black text-orange-500">02</span>
              <h3 className="text-lg font-bold text-gray-900 mt-2 mb-2">
                <span className="text-orange-500">전문 시공 보장</span>
              </h3>
              <p className="text-gray-600 text-sm">
                시공자격, 시공장비, 전문인력을 갖추고 저렴한 견적과 완성도 높은 작업을 책임집니다.
              </p>
            </div>

            {/* Card 03 */}
            <div className="bg-white p-6 rounded-xl border-2 border-orange-100 shadow-sm hover:shadow-md transition-shadow">
              <span className="text-3xl font-black text-orange-500">03</span>
              <h3 className="text-lg font-bold text-gray-900 mt-2 mb-2">
                <span className="text-orange-500">1:1 전담 매니저</span>
              </h3>
              <p className="text-gray-600 text-sm">
                계약부터 시공 마무리, 사후 A/S까지 한순간도 놓치지 않고 전담 매니저가 함께합니다.
              </p>
            </div>

            {/* Card 04 */}
            <div className="bg-white p-6 rounded-xl border-2 border-orange-100 shadow-sm hover:shadow-md transition-shadow">
              <span className="text-3xl font-black text-orange-500">04</span>
              <h3 className="text-lg font-bold text-gray-900 mt-2 mb-2">
                <span className="text-orange-500">폐업지원금 600만원</span>
              </h3>
              <p className="text-gray-600 text-sm">
                정부 지원금 신청 처리 절차부터 수령까지 전 과정을 책임집니다.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
