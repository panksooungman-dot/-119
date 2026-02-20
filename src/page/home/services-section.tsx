'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Building2, Hammer, Wrench, Recycle, RefreshCw, Trash2, ArrowRight } from 'lucide-react'
import { services } from '@/state/company'

gsap.registerPlugin(ScrollTrigger)

const iconMap: Record<string, React.ElementType> = {
  building: Building2,
  hammer: Hammer,
  wrench: Wrench,
  recycle: Recycle,
  refresh: RefreshCw,
  trash: Trash2,
}

export default function ServicesSection() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const cards = sectionRef.current?.querySelectorAll('.service-card')
    if (!cards) return

    gsap.fromTo(
      cards,
      { y: 60, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
        },
      }
    )
  }, [])

  return (
    <section id="services" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="mb-14">
          <p className="text-orange-500 text-sm font-bold tracking-widest uppercase mb-3">서비스</p>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <h2 className="text-3xl md:text-5xl font-black text-gray-900 leading-tight">
              전문 철거 서비스
              <br />
              <span className="text-orange-500">6가지 분야</span>
            </h2>
            <p className="text-gray-500 text-base max-w-sm leading-relaxed">
              건물 철거부터 금속 처리, 원상복구까지 <br />모든 철거 관련 업무를 원스톱으로 처리합니다.
            </p>
          </div>
        </div>

        <div
          ref={sectionRef}
          className="flex overflow-x-auto gap-4 pb-8 snap-x snap-mandatory scroll-smooth hide-scrollbar px-4 -mx-4"
          style={{
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
          }}
        >
          {services.map((service, index) => {
            return (
              <div
                key={service.id}
                className="service-card group relative overflow-hidden bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 flex-shrink-0 w-[280px] snap-center"
              >
                {/* Image */}
                <div className="h-[200px] overflow-hidden rounded-t-2xl">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>

                {/* Content */}
                <div className="p-6 text-center">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">
                    {service.title}
                  </h3>

                  {/* Divider */}
                  <div className="w-12 h-0.5 bg-gray-300 mx-auto mb-4" />

                  {/* VIEW Button */}
                  <button
                    className={`px-6 py-2 rounded-full text-xs font-bold uppercase transition-all duration-200 ${
                      index === 3
                        ? 'bg-orange-500 text-white hover:bg-orange-600'
                        : 'bg-gray-900 text-white hover:bg-gray-800'
                    }`}
                  >
                    VIEW
                  </button>
                </div>
              </div>
            )
          })}
        </div>

        {/* Scroll indicator dots */}
        <div className="flex justify-center gap-2 mt-6">
          {services.map((_, index) => (
            <div
              key={index}
              className={`h-2 rounded-full transition-all ${
                index === 0 ? 'w-8 bg-orange-500' : 'w-2 bg-gray-300'
              }`}
            />
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white font-bold px-8 py-4 transition-all duration-200"
          >
            무료 견적 문의하기 <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  )
}
