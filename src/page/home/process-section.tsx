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
    <section id="process" className="py-24 px-6 bg-gray-900">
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
            <p className="text-orange-400 text-sm font-bold tracking-widest uppercase mb-3">진행절차</p>
            <h2 className="text-3xl md:text-4xl font-black text-white mb-10 leading-tight">
              4단계로 완성되는
              <br />
              안심 철거 서비스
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
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-black text-orange-400">STEP {step.step}</span>
                        </div>
                        <h3 className="text-lg font-black text-white mb-1">{step.title}</h3>
                        <p className="text-gray-300 text-sm leading-relaxed">{step.description}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>

        {/* 경기금속.철거업체의 약속 섹션 */}
        <div className="mt-32">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black text-white mb-4">
              첫 견적부터 공사 마무리까지 <span className="text-orange-400">객관화시킨 약속</span>
              <br />
              모든 과정을 꼼꼼하고 책임감 있게 처리하겠습니다.
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
            {/* Card 01 */}
            <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700">
              <div className="mb-4">
                <span className="text-5xl font-black text-blue-400">01</span>
              </div>
              <h3 className="text-2xl font-black text-white mb-3">
                쓸데없는 추가요금,
                <br />
                <span className="text-blue-400">단돈 1원도 받생하지 않습니다.</span>
              </h3>
              <p className="text-gray-300 leading-relaxed mb-2">
                방문 견적 내에서 정직하게 시공하며,
              </p>
              <p className="text-gray-300 leading-relaxed">
                고객님의 동의 없는 추가요금은 일절 발생하지 않습니다.
              </p>
            </div>

            {/* Card 02 */}
            <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700">
              <div className="mb-4">
                <span className="text-5xl font-black text-blue-400">02</span>
              </div>
              <h3 className="text-2xl font-black text-white mb-3">
                시공자격, 시공장비, 전문인력
                <br />
                <span className="text-blue-400">고객님의 만족을 위한 모든 조건을 갖췄습니다.</span>
              </h3>
              <p className="text-gray-300 leading-relaxed mb-2">
                완벽한 시공 조건과 전문 인력을 바탕으로,
              </p>
              <p className="text-gray-300 leading-relaxed">
                저렴한 견적과 완성도 높은 작업 퀄리티,
              </p>
              <p className="text-gray-300 leading-relaxed">
                모두 책임지겠습니다.
              </p>
            </div>

            {/* Card 03 */}
            <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700">
              <div className="mb-4">
                <span className="text-5xl font-black text-blue-400">03</span>
              </div>
              <h3 className="text-2xl font-black text-white mb-3">
                첫 시작부터 마무리까지,
                <br />
                <span className="text-blue-400">1:1 전담 매니저가 배 순간 함께합니다.</span>
              </h3>
              <p className="text-gray-300 leading-relaxed mb-2">
                계약 시작부터 시공 마무리, 사후 A/S까지,
              </p>
              <p className="text-gray-300 leading-relaxed">
                한순간도 놓치지 않고 전담 매니저가
              </p>
              <p className="text-gray-300 leading-relaxed">
                함께하겠습니다.
              </p>
            </div>

            {/* Card 04 */}
            <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700">
              <div className="mb-4">
                <span className="text-5xl font-black text-blue-400">04</span>
              </div>
              <h3 className="text-2xl font-black text-white mb-3">
                고객님의 새로운 시작을 응원하기 위해
                <br />
                <span className="text-blue-400">폐업지원금 600만원, 저희가 받아드립니다.</span>
              </h3>
              <p className="text-gray-300 leading-relaxed">
                고객님들에서 어려워하시는 정부 지원금 신청 처리 &ldquo;절차&rdquo;들이 신청부터 수령까지 전 과정을 책임집니다.
              </p>
            </div>
          </div>

          <div className="text-center mt-16">
            <h3 className="text-4xl md:text-6xl font-black text-white">
              시공막금 중요한 건 바로, <span className="text-orange-400">안전 민원관리</span>
            </h3>
          </div>
        </div>
      </div>
    </section>
  )
}
