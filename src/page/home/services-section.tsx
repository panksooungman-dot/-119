'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Building2, Hammer, Wrench, Recycle, RefreshCw, Trash2, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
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
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)
  const [selectedService, setSelectedService] = useState<typeof services[0] | null>(null)

  const scrollTo = (direction: 'left' | 'right') => {
    const container = scrollContainerRef.current
    if (!container) return

    const cardWidth = 320 + 16 // card width + gap
    const scrollAmount = direction === 'left' ? -cardWidth : cardWidth

    container.scrollBy({
      left: scrollAmount,
      behavior: 'smooth',
    })
  }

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

  useEffect(() => {
    const container = scrollContainerRef.current
    if (!container) return

    const handleScroll = () => {
      const scrollLeft = container.scrollLeft
      const cardWidth = 320 + 16 // card width + gap
      const index = Math.round(scrollLeft / cardWidth)
      setActiveIndex(index)

      // Update arrow button states
      setCanScrollLeft(scrollLeft > 10)
      setCanScrollRight(scrollLeft < container.scrollWidth - container.clientWidth - 10)
    }

    container.addEventListener('scroll', handleScroll)
    handleScroll() // Initial check
    return () => container.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section id="services" className="py-12 md:py-24 px-4 md:px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 md:mb-16 text-center">
          <p className="text-orange-500 text-xs md:text-sm font-bold tracking-widest uppercase mb-2 md:mb-4">서비스</p>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black text-gray-900 leading-tight mb-3 md:mb-6">
            전문 철거 서비스 <span className="text-orange-500">6가지 분야</span>
          </h2>
          <p className="text-gray-600 text-base md:text-lg lg:text-xl leading-relaxed max-w-3xl mx-auto px-2">
            건물 철거부터 금속 처리, 원상복구까지 모든 철거 관련 업무를 원스톱으로 처리합니다.
          </p>
        </div>

        <div className="relative">
          {/* Left Arrow */}
          {canScrollLeft && (
            <button
              onClick={() => scrollTo('left')}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white/90 hover:bg-white shadow-lg rounded-full p-3 transition-all duration-200 hover:scale-110"
              aria-label="이전"
            >
              <ChevronLeft size={24} className="text-gray-900" />
            </button>
          )}

          {/* Right Arrow */}
          {canScrollRight && (
            <button
              onClick={() => scrollTo('right')}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white/90 hover:bg-white shadow-lg rounded-full p-3 transition-all duration-200 hover:scale-110"
              aria-label="다음"
            >
              <ChevronRight size={24} className="text-gray-900" />
            </button>
          )}

          <div
            ref={scrollContainerRef}
            className="flex overflow-x-auto gap-4 pb-8 snap-x snap-mandatory scroll-smooth hide-scrollbar px-4 -mx-4"
            style={{
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
            }}
          >
          {services.map((service, index) => {
            const Icon = iconMap[service.icon]
            return (
              <div
                key={service.id}
                ref={index === 0 ? sectionRef : null}
                className="service-card group relative overflow-hidden bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 flex-shrink-0 w-[320px] snap-center"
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
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 bg-orange-500 flex items-center justify-center flex-shrink-0">
                      <Icon size={16} className="text-white" />
                    </div>
                    <h3 className="text-lg font-black text-gray-900">
                      {service.title}
                    </h3>
                  </div>

                  <p className="text-gray-600 text-sm leading-relaxed mb-4">
                    {service.description}
                  </p>

                  <ul className="space-y-2 mb-4">
                    {service.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-xs text-gray-500">
                        <span className="w-1 h-1 bg-orange-500 rounded-full flex-shrink-0 mt-1.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Divider */}
                  <div className="w-full h-px bg-gray-200 mb-4" />

                  {/* VIEW Button */}
                  <button
                    onClick={() => setSelectedService(service)}
                    className={`w-full py-2.5 rounded-lg text-xs font-bold uppercase transition-all duration-200 ${
                      index === 3
                        ? 'bg-orange-500 text-white hover:bg-orange-600'
                        : 'bg-gray-900 text-white hover:bg-gray-800'
                    }`}
                  >
                    자세히 보기
                  </button>
                </div>
              </div>
            )
          })}
          </div>
        </div>

        {/* Scroll indicator dots */}
        <div className="flex justify-center gap-2 mt-4 md:mt-6">
          {services.map((_, index) => (
            <div
              key={index}
              className={`h-1.5 md:h-2 rounded-full transition-all duration-300 ${
                index === activeIndex ? 'w-6 md:w-8 bg-orange-500' : 'w-1.5 md:w-2 bg-gray-300'
              }`}
            />
          ))}
        </div>

        <div className="mt-8 md:mt-12 text-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 md:gap-3 bg-gray-900 text-white hover:bg-orange-500 font-black px-6 md:px-10 py-3 md:py-5 text-base md:text-lg transition-all duration-200 hover:scale-105 shadow-lg rounded-lg"
          >
            무료 견적 문의하기 <ArrowRight size={16} className="md:w-5 md:h-5" />
          </a>
        </div>

        {/* Service Detail Modal */}
        {selectedService && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
            onClick={() => setSelectedService(null)}
          >
            <div
              className="relative bg-white rounded-xl md:rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedService(null)}
                className="absolute top-2 right-2 md:top-4 md:right-4 z-10 bg-white/90 hover:bg-white rounded-full p-2 transition-all duration-200 hover:scale-110 shadow-lg"
              >
                <svg className="w-5 h-5 md:w-6 md:h-6 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              {/* Image */}
              <div className="relative h-[250px] md:h-[400px] overflow-hidden rounded-t-xl md:rounded-t-2xl">
                <img
                  src={selectedService.image}
                  alt={selectedService.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>

                {/* Icon Badge */}
                <div className="absolute top-3 left-3 md:top-6 md:left-6">
                  <div className="inline-flex items-center gap-1.5 md:gap-2 px-2.5 md:px-4 py-1.5 md:py-2 bg-orange-500 text-white font-black text-sm md:text-base rounded-lg shadow-lg">
                    {(() => {
                      const Icon = iconMap[selectedService.icon]
                      return <Icon size={16} className="md:w-5 md:h-5" />
                    })()}
                    <span>{selectedService.title}</span>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-4 md:p-8">
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-black text-gray-900 mb-4 md:mb-6">
                  {selectedService.title}
                </h2>

                <p className="text-gray-700 text-base md:text-lg leading-relaxed mb-6 md:mb-8">
                  {selectedService.description}
                </p>

                {/* Features */}
                <div className="border-t border-gray-200 pt-4 md:pt-6 mb-6 md:mb-8">
                  <h3 className="text-lg md:text-xl font-black text-gray-900 mb-3 md:mb-4">주요 서비스 내용</h3>
                  <ul className="space-y-2 md:space-y-3">
                    {selectedService.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2 md:gap-3">
                        <span className="text-orange-500 font-black text-lg md:text-xl">•</span>
                        <span className="text-gray-700 font-semibold text-sm md:text-base">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Service Details - Only for 건물 완전 철거 */}
                {selectedService.id === 1 && (
                  <div className="border-t border-gray-200 pt-4 md:pt-6 mb-6 md:mb-8">
                    <h3 className="text-lg md:text-xl font-black text-gray-900 mb-4 md:mb-6">세부 서비스 안내</h3>
                    <div className="space-y-6 md:space-y-8">
                      {/* 01 기계식 주차기 철거 */}
                      <div className="flex flex-col md:flex-row gap-4 md:gap-6 items-start">
                        <div className="flex-shrink-0 w-full md:w-[300px] lg:w-[400px]">
                          <img
                            src="/services/building-01.jpg"
                            alt="기계식 주차기 철거"
                            className="w-full h-[200px] md:h-[250px] object-cover rounded-lg md:rounded-xl shadow-lg"
                          />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 md:gap-3 mb-2 md:mb-3">
                            <span className="text-3xl md:text-4xl font-black text-orange-500">01</span>
                            <h4 className="text-xl md:text-2xl font-black text-gray-900">
                              <span className="text-orange-500">기계식 주차기</span> 철거
                            </h4>
                          </div>
                          <p className="text-gray-700 text-sm md:text-base leading-relaxed mb-2 md:mb-3">
                            노후화된 기계식 주차설비의 안전한 철거를 전문으로 합니다. 복잡한 기계 구조와 전기 시스템에 대한 전문 지식을 바탕으로, 체계적인 해체 계획을 수립하여 작업을 진행합니다.
                          </p>
                          <p className="text-gray-700 text-sm md:text-base leading-relaxed mb-2 md:mb-3">
                            전기 차단부터 구동장치 분리, 프레임 해체까지 단계별 안전 절차를 준수하며, 유압 장치 및 전기 배선의 안전한 처리를 보장합니다.
                          </p>
                          <p className="text-gray-700 text-sm md:text-base leading-relaxed">
                            철거 후 발생하는 금속 폐기물은 분류하여 재활용하고, 현장 정리까지 책임지고 완료합니다.
                          </p>
                        </div>
                      </div>

                      {/* 02 주차타워 철거 */}
                      <div className="flex flex-col md:flex-row gap-4 md:gap-6 items-start">
                        <div className="flex-shrink-0 w-full md:w-[300px] lg:w-[400px]">
                          <img
                            src="/services/building-02.jpg"
                            alt="주차타워 철거"
                            className="w-full h-[200px] md:h-[250px] object-cover rounded-lg md:rounded-xl shadow-lg"
                          />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 md:gap-3 mb-2 md:mb-3">
                            <span className="text-3xl md:text-4xl font-black text-orange-500">02</span>
                            <h4 className="text-xl md:text-2xl font-black text-gray-900">
                              <span className="text-orange-500">주차타워</span> 철거
                            </h4>
                          </div>
                          <p className="text-gray-700 text-sm md:text-base leading-relaxed mb-2 md:mb-3">
                            대형 주차타워 구조물의 해체는 높은 기술력과 전문 장비가 필요한 고난도 작업입니다. 구조 안전 진단을 선행하여 붕괴 위험을 사전에 차단하고, 인근 건물과 시설물의 안전을 최우선으로 고려합니다.
                          </p>
                          <p className="text-gray-700 text-sm md:text-base leading-relaxed mb-2 md:mb-3">
                            층별 하향식 해체 방식을 적용하여 안전성을 확보하며, 대형 크레인과 전문 절단 장비를 활용한 체계적인 해체 작업을 수행합니다.
                          </p>
                          <p className="text-gray-700 text-sm md:text-base leading-relaxed">
                            철골 구조물의 재활용 가능 자재는 분류 수거하여 처리 비용을 절감하고, 환경 보호에도 기여합니다.
                          </p>
                        </div>
                      </div>

                      {/* 03 공장철거 및 정리 */}
                      <div className="flex flex-col md:flex-row gap-4 md:gap-6 items-start">
                        <div className="flex-shrink-0 w-full md:w-[300px] lg:w-[400px]">
                          <img
                            src="/services/building-03.jpg"
                            alt="공장철거 및 정리"
                            className="w-full h-[200px] md:h-[250px] object-cover rounded-lg md:rounded-xl shadow-lg"
                          />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 md:gap-3 mb-2 md:mb-3">
                            <span className="text-3xl md:text-4xl font-black text-orange-500">03</span>
                            <h4 className="text-xl md:text-2xl font-black text-gray-900">
                              <span className="text-orange-500">공장철거</span> 및 정리
                            </h4>
                          </div>
                          <p className="text-gray-700 text-sm md:text-base leading-relaxed mb-2 md:mb-3">
                            공장 이전이나 폐업 시 발생하는 대규모 철거 및 정리 작업을 원스톱으로 처리합니다. 생산설비, 기계장치, 배관 시스템, 전기 설비 등 공장 내 모든 시설물의 철거와 반출을 체계적으로 진행합니다.
                          </p>
                          <p className="text-gray-700 text-sm md:text-base leading-relaxed mb-2 md:mb-3">
                            작업환경, 장비 사용 여부, 폐기물 종류와 양에 따라 정확한 견적을 산출하며, 산업폐기물 처리 허가를 보유하여 합법적이고 안전한 폐기물 처리를 보장합니다.
                          </p>
                          <p className="text-gray-700 text-sm md:text-base leading-relaxed">
                            대형 중장비와 전문 인력을 투입하여 신속하게 작업을 완료하고, 부지 정리까지 깔끔하게 마무리합니다.
                          </p>
                        </div>
                      </div>

                      {/* 04 노후 호이스트 및 노후승강기·엘리베이터 철거 */}
                      <div className="flex flex-col md:flex-row gap-4 md:gap-6 items-start">
                        <div className="flex-shrink-0 w-full md:w-[300px] lg:w-[400px]">
                          <img
                            src="/services/building-04.jpg"
                            alt="노후 호이스트 및 승강기 철거"
                            className="w-full h-[200px] md:h-[250px] object-cover rounded-lg md:rounded-xl shadow-lg"
                          />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 md:gap-3 mb-2 md:mb-3">
                            <span className="text-3xl md:text-4xl font-black text-orange-500">04</span>
                            <h4 className="text-xl md:text-2xl font-black text-gray-900">
                              <span className="text-orange-500">노후 호이스트·승강기·엘리베이터</span> 철거
                            </h4>
                          </div>
                          <p className="text-gray-700 text-sm md:text-base leading-relaxed mb-2 md:mb-3">
                            안전사고 위험이 높은 노후 승강설비의 전문 철거 서비스를 제공합니다. 호이스트, 화물용 승강기, 노후 엘리베이터 등 수직 이동 장치의 해체는 고소작업과 중량물 취급 기술이 필수적입니다.
                          </p>
                          <p className="text-gray-700 text-sm md:text-base leading-relaxed mb-2 md:mb-3">
                            권상기계실부터 승강로 내부 가이드레일, 카, 카운터웨이트까지 모든 구성품을 안전하게 해체하며, 승강로 내부의 좁은 공간에서도 정밀한 작업이 가능합니다.
                          </p>
                          <p className="text-gray-700 text-sm md:text-base leading-relaxed">
                            전기 안전 조치를 최우선으로 하고, 추락 방지 안전장치를 완비한 전문 인력이 작업하여 무사고 철거를 실현합니다.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Service Details - Only for 부분 철거 */}
                {selectedService.id === 3 && (
                  <div className="border-t border-gray-200 pt-4 md:pt-6 mb-6 md:mb-8">
                    <h3 className="text-lg md:text-xl font-black text-gray-900 mb-4 md:mb-6">세부 서비스 안내</h3>
                    <div className="space-y-6 md:space-y-8">
                      {/* 01 사무실 철거 */}
                      <div className="flex flex-col md:flex-row gap-4 md:gap-6 items-start">
                        <div className="flex-shrink-0 w-full md:w-[300px] lg:w-[400px]">
                          <img
                            src="/services/partial-01.jpg"
                            alt="사무실 철거"
                            className="w-full h-[200px] md:h-[250px] object-cover rounded-lg md:rounded-xl shadow-lg"
                          />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 md:gap-3 mb-2 md:mb-3">
                            <span className="text-3xl md:text-4xl font-black text-orange-500">01</span>
                            <h4 className="text-xl md:text-2xl font-black text-gray-900">
                              <span className="text-orange-500">사무실</span> 철거
                            </h4>
                          </div>
                          <p className="text-gray-700 text-sm md:text-base leading-relaxed mb-2 md:mb-3">
                            사무실 철거는 사무 공간을 비우고 원래 상태로 되돌리는 작업으로, 크게 철거와 원상복구로 나눌 수 있습니다. 철거는 사무실 내부의 모든 설비, 비품, 가구 등을 제거하는 과정이고, 원상복구는 철거 후 임대 계약 조건에 따라 사무실을 원래 상태로 복구하는 것을 의미합니다.
                          </p>
                          <p className="text-gray-700 text-sm md:text-base leading-relaxed">
                            폐기물철거 깔끔하게 처리하여 드립니다.
                          </p>
                        </div>
                      </div>

                      {/* 02 칸막이 철거 */}
                      <div className="flex flex-col md:flex-row gap-4 md:gap-6 items-start">
                        <div className="flex-shrink-0 w-full md:w-[300px] lg:w-[400px]">
                          <img
                            src="/services/partial-02.jpg"
                            alt="칸막이 철거"
                            className="w-full h-[200px] md:h-[250px] object-cover rounded-lg md:rounded-xl shadow-lg"
                          />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 md:gap-3 mb-2 md:mb-3">
                            <span className="text-3xl md:text-4xl font-black text-orange-500">02</span>
                            <h4 className="text-xl md:text-2xl font-black text-gray-900">
                              <span className="text-orange-500">칸막이</span> 철거
                            </h4>
                          </div>
                          <p className="text-gray-700 text-sm md:text-base leading-relaxed">
                            칸막이 철거란 건물이나 공간 내부의 칸막이 벽을 허물거나 제거하는 작업을 말합니다. 사무실, 상가, 주택 등 다양한 공간에서 공간 분할을 위해 설치된 칸막이를 제거하여 공간을 넓히거나 용도를 변경하기 위해 실시됩니다.
                          </p>
                        </div>
                      </div>

                      {/* 03 학원 철거 */}
                      <div className="flex flex-col md:flex-row gap-4 md:gap-6 items-start">
                        <div className="flex-shrink-0 w-full md:w-[300px] lg:w-[400px]">
                          <img
                            src="/services/partial-03.jpg"
                            alt="학원 철거"
                            className="w-full h-[200px] md:h-[250px] object-cover rounded-lg md:rounded-xl shadow-lg"
                          />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 md:gap-3 mb-2 md:mb-3">
                            <span className="text-3xl md:text-4xl font-black text-orange-500">03</span>
                            <h4 className="text-xl md:text-2xl font-black text-gray-900">
                              <span className="text-orange-500">학원</span> 철거
                            </h4>
                          </div>
                          <p className="text-gray-700 text-sm md:text-base leading-relaxed">
                            학원철거란 학원 시설이나 내부 인테리어를 철거하고 원래의 상태로 되돌리는 작업을 의미합니다. 학원 운영 종료 후 원상 복구를 위해 진행되거나, 다른 용도로 공간을 변경하기 위해 필요합니다.
                          </p>
                        </div>
                      </div>

                      {/* 04 내부 철거 */}
                      <div className="flex flex-col md:flex-row gap-4 md:gap-6 items-start">
                        <div className="flex-shrink-0 w-full md:w-[300px] lg:w-[400px]">
                          <img
                            src="/services/partial-04.jpg"
                            alt="내부 철거"
                            className="w-full h-[200px] md:h-[250px] object-cover rounded-lg md:rounded-xl shadow-lg"
                          />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 md:gap-3 mb-2 md:mb-3">
                            <span className="text-3xl md:text-4xl font-black text-orange-500">04</span>
                            <h4 className="text-xl md:text-2xl font-black text-gray-900">
                              <span className="text-orange-500">내부</span> 철거
                            </h4>
                          </div>
                          <p className="text-gray-700 text-sm md:text-base leading-relaxed">
                            내부철거란 건물이나 시설의 내부 구조물을 철거하는 작업을 의미합니다. 여기에는 벽, 천장, 바닥, 칸막이, 설비, 마감재 등을 철거하는 작업이 포함됩니다. 특히 인테리어 변경이나 리모델링, 또는 원상복구 과정에서 주로 진행됩니다.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Service Details - Only for 인테리어 철거 */}
                {selectedService.id === 2 && (
                  <div className="border-t border-gray-200 pt-4 md:pt-6 mb-6 md:mb-8">
                    <h3 className="text-lg md:text-xl font-black text-gray-900 mb-4 md:mb-6">세부 서비스 안내</h3>
                    <div className="space-y-6 md:space-y-8">
                      {/* 01 인테리어 철거 */}
                      <div className="flex flex-col md:flex-row gap-4 md:gap-6 items-start">
                        <div className="flex-shrink-0 w-full md:w-[300px] lg:w-[400px]">
                          <img
                            src="/services/interior-01.jpg"
                            alt="인테리어 철거"
                            className="w-full h-[200px] md:h-[250px] object-cover rounded-lg md:rounded-xl shadow-lg"
                          />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 md:gap-3 mb-2 md:mb-3">
                            <span className="text-3xl md:text-4xl font-black text-orange-500">01</span>
                            <h4 className="text-xl md:text-2xl font-black text-gray-900">
                              <span className="text-orange-500">인테리어</span> 철거
                            </h4>
                          </div>
                          <p className="text-gray-700 text-sm md:text-base leading-relaxed">
                            인테리어 철거란 : 천장재, 바닥재, 칸막이, 벽면 마감재, 주방, 화장실 등 용도에 맞게 시설되어 있는 인테리어를 철거하는 작업입니다
                          </p>
                        </div>
                      </div>

                      {/* 02 매장 철거 */}
                      <div className="flex flex-col md:flex-row gap-4 md:gap-6 items-start">
                        <div className="flex-shrink-0 w-full md:w-[300px] lg:w-[400px]">
                          <img
                            src="/services/interior-02.jpg"
                            alt="매장 철거"
                            className="w-full h-[200px] md:h-[250px] object-cover rounded-lg md:rounded-xl shadow-lg"
                          />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 md:gap-3 mb-2 md:mb-3">
                            <span className="text-3xl md:text-4xl font-black text-orange-500">02</span>
                            <h4 className="text-xl md:text-2xl font-black text-gray-900">
                              <span className="text-orange-500">매장</span> 철거
                            </h4>
                          </div>
                          <p className="text-gray-700 text-sm md:text-base leading-relaxed">
                            매장 철거는 폐업하거나 매장 공간을 변경할 때 필요한 작업으로, 내부 시설 및 구조물 등을 철거하고 원상 복구하는 것을 포함합니다. 철거 범위는 가벽, 바닥, 천장, 전기 설비, 간판, 시트지 등 다양하며, 필요에 따라 폐기물 처리까지 진행됩니다.
                          </p>
                        </div>
                      </div>

                      {/* 03 노래방 철거 */}
                      <div className="flex flex-col md:flex-row gap-4 md:gap-6 items-start">
                        <div className="flex-shrink-0 w-full md:w-[300px] lg:w-[400px]">
                          <img
                            src="/services/interior-03.jpg"
                            alt="노래방 철거"
                            className="w-full h-[200px] md:h-[250px] object-cover rounded-lg md:rounded-xl shadow-lg"
                          />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 md:gap-3 mb-2 md:mb-3">
                            <span className="text-3xl md:text-4xl font-black text-orange-500">03</span>
                            <h4 className="text-xl md:text-2xl font-black text-gray-900">
                              <span className="text-orange-500">노래방</span> 철거
                            </h4>
                          </div>
                          <p className="text-gray-700 text-sm md:text-base leading-relaxed">
                            노래방 철거는 노래방 기기 및 내부 시설 전체를 제거하는 작업으로, 철거 비용은 평수, 철거 범위, 폐기물 처리 방식 등에 따라 달라집니다. 일반적으로 평당 10만원 이상의 비용이 발생할 수 있으며, 전문 철거 업체를 통해 안전하고 신속하게 진행하는 것이 좋습니다.
                          </p>
                        </div>
                      </div>

                      {/* 04 아파트 인테리어철거 */}
                      <div className="flex flex-col md:flex-row gap-4 md:gap-6 items-start">
                        <div className="flex-shrink-0 w-full md:w-[300px] lg:w-[400px]">
                          <img
                            src="/services/interior-04.jpg"
                            alt="아파트 인테리어철거"
                            className="w-full h-[200px] md:h-[250px] object-cover rounded-lg md:rounded-xl shadow-lg"
                          />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 md:gap-3 mb-2 md:mb-3">
                            <span className="text-3xl md:text-4xl font-black text-orange-500">04</span>
                            <h4 className="text-xl md:text-2xl font-black text-gray-900">
                              <span className="text-orange-500">아파트</span> 인테리어철거
                            </h4>
                          </div>
                          <p className="text-gray-700 text-sm md:text-base leading-relaxed">
                            아파트 인테리어 철거는 기존 마감재(벽지, 바닥재, 타일, 샷시 등)와 설비(배관, 전기 등)를 제거하는 작업입니다. 철거는 인테리어 공사에서 중요한 첫 단계이며, 철거 범위와 방식에 따라 비용과 시간이 달라집니다. 일반적으로 평당 5만원~15만원 정도의 비용이 발생하며, 철거 범위와 난이도에 따라 비용은 더 늘어날 수 있습니다.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Service Details - Only for 금속·스크랩 처리 */}
                {selectedService.id === 4 && (
                  <div className="border-t border-gray-200 pt-4 md:pt-6 mb-6 md:mb-8">
                    <h3 className="text-lg md:text-xl font-black text-gray-900 mb-4 md:mb-6">무한하게 재활용 가능한 친환경 소재 &lsquo;철스크랩&rsquo;</h3>

                    {/* 철, 인류의 역사를 바꾸다 */}
                    <div className="mb-6 md:mb-8">
                      <img
                        src="/services/scrap-01.jpg"
                        alt="철스크랩"
                        className="w-full h-[250px] md:h-[400px] object-cover rounded-lg md:rounded-xl shadow-lg mb-3 md:mb-4"
                      />
                      <h4 className="text-base md:text-lg font-black text-blue-600 mb-2 md:mb-3">철, 인류의 역사를 바꾸다</h4>
                      <p className="text-gray-700 text-sm md:text-base leading-relaxed mb-3 md:mb-4">
                        철은 인류의 역사에서 가장 중요하고 많은 비중을 차지하는 금속입니다. 청동기 시대를 지나 철을 다루는 기술이 발전하며 많은 변화가 일어났는데요. 철로 더 단단하고 날카로운 무기를 만들 수 있게 되자 영토와 세력을 확장하려는 부족간의 대결이 늘어났고, 힘이 센 부족들이 지배력을 넓히며 국가의 형태가 나타나기 시작했습니다.
                      </p>
                      <img
                        src="/services/scrap-02.jpg"
                        alt="철기구"
                        className="w-full h-[250px] md:h-[400px] object-cover rounded-lg md:rounded-xl shadow-lg mb-3 md:mb-4"
                      />
                      <p className="text-gray-700 text-sm md:text-base leading-relaxed mb-3 md:mb-4">
                        인류 역사에 많은 영향을 미친 철은 오늘날에도 가장 많이 사용되고 있는 금속이기도 합니다. 하지만 아무리 매장량이 많은 흔한 금속이라 해도 <strong>지구의 자원은 유한</strong>합니다. 따라서 업계에서도 철을 무작정 채굴하지 않고, <strong className="text-orange-500">기존의 철을 재활용하여 환경과 경제를 모두 위하는 방법을 실천</strong>하는데요. 바로 &lsquo;<strong className="text-orange-500">철스크랩</strong>&rsquo; 입니다.
                      </p>
                    </div>

                    {/* 철스크랩, 환경과 경제를 모두 지키는 방법 */}
                    <div className="mb-6 md:mb-8">
                      <h4 className="text-base md:text-lg font-black text-blue-600 mb-2 md:mb-3">철스크랩, 환경과 경제를 모두 지키는 방법</h4>
                      <img
                        src="/services/scrap-03.jpg"
                        alt="철스크랩 처리"
                        className="w-full h-[250px] md:h-[400px] object-cover rounded-lg md:rounded-xl shadow-lg mb-3 md:mb-4"
                      />
                      <p className="text-gray-700 text-sm md:text-base leading-relaxed mb-3 md:mb-4">
                        철스크랩은 철과 스크랩의 합성어입니다. 수거된 물건 중 재활용이 가능한 고철과 폐자동차 등은 <strong>길로틴</strong>, <strong>슈레더</strong> 등의 가공·정제 설비를 거쳐 제강사의 원료로 새롭게 태어나게 됩니다.
                      </p>
                      <p className="text-gray-700 text-sm md:text-base leading-relaxed mb-3 md:mb-4">
                        철스크랩은 자동차, 기계, 선박 등 크기나 부피가 거대한 폐기물만 해체하여 활용하는 것이 아닙니다. 건축물 철거시 발생되는 철근, 형강 등도 모두 철스크랩의 대상이 되죠. 거의 무한하게 재활용이 가능한 친환경 소재입니다.
                      </p>
                    </div>

                    {/* 철스크랩의 종류 */}
                    <div className="mb-6 md:mb-8">
                      <h4 className="text-base md:text-lg font-black text-blue-600 mb-2 md:mb-3">철스크랩의 종류</h4>
                      <div className="bg-gray-50 p-4 md:p-6 rounded-lg md:rounded-xl">
                        <ul className="space-y-3 md:space-y-4">
                          <li className="flex items-start gap-2 md:gap-3">
                            <span className="text-orange-500 font-black text-lg md:text-xl">•</span>
                            <div>
                              <strong className="text-gray-900 text-sm md:text-base">가공스크랩</strong>
                              <p className="text-gray-700 text-xs md:text-sm mt-1">철강 제품을 가공하는 과정에서 발생됩니다. 자동차 외장을 생산하기 위해 철판을 프레스 작업하고 남은 자투리 철판이 해당됩니다.</p>
                            </div>
                          </li>
                          <li className="flex items-start gap-2 md:gap-3">
                            <span className="text-orange-500 font-black text-lg md:text-xl">•</span>
                            <div>
                              <strong className="text-gray-900 text-sm md:text-base">노폐스크랩</strong>
                              <p className="text-gray-700 text-xs md:text-sm mt-1">용도를 다한 철강 제품을 폐기할 때 발생됩니다. 건물 철거 시 발생되는 폐철근, 폐형강류, 폐기계 등을 해체할 때 발생되는 폐철강류가 이에 해당됩니다.</p>
                            </div>
                          </li>
                          <li className="flex items-start gap-2 md:gap-3">
                            <span className="text-orange-500 font-black text-lg md:text-xl">•</span>
                            <div>
                              <strong className="text-gray-900 text-sm md:text-base">자가 발생스크랩</strong>
                              <p className="text-gray-700 text-xs md:text-sm mt-1">고로, 전기로 등 철강재 생산과정에서 제품화에 부합되지 않거나, 생산 공정 중 발생되는 자투리 스크랩입니다.</p>
                            </div>
                          </li>
                        </ul>
                      </div>
                    </div>

                    {/* 철스크랩 대표 가공 설비 */}
                    <div className="mb-6 md:mb-8">
                      <h4 className="text-base md:text-lg font-black text-blue-600 mb-2 md:mb-3">철스크랩 대표 가공 설비</h4>
                      <img
                        src="/services/scrap-04.jpg"
                        alt="슈레더와 길로틴"
                        className="w-full h-auto object-cover rounded-lg md:rounded-xl shadow-lg mb-3 md:mb-4"
                      />
                      <div className="space-y-4 md:space-y-6">
                        <div className="bg-orange-50 p-4 md:p-6 rounded-lg md:rounded-xl">
                          <h5 className="text-sm md:text-md font-black text-orange-500 mb-2">슈레더</h5>
                          <p className="text-gray-700 text-xs md:text-sm leading-relaxed">
                            <strong>폐자동차에 포함된 철스크랩, 비철 등의 유가품을 선별하기 위해 만들어진 설비</strong>입니다. 폐자동차는 철판, 비철, 고무, 유리, 시트, 플라스틱 등이 혼재되어 있어 그대로는 재활용할 수 없으므로, 슈레더 설비에 투입하여 잘게 파쇄한 후 풍력으로 폐기물을 선별하고, 자력선별로 철스크랩을 구분하고, 와류선별로 비철류를 골라낸 후 중액선별기와 수선별을 통해 알루미늄, 스텐, 구리 등 세부 선별하여 자원화하고 있습니다.
                          </p>
                        </div>
                        <div className="bg-orange-50 p-4 md:p-6 rounded-lg md:rounded-xl">
                          <h5 className="text-sm md:text-md font-black text-orange-500 mb-2">길로틴</h5>
                          <p className="text-gray-700 text-xs md:text-sm leading-relaxed">
                            <strong>길로틴은 철스크랩을 압축/절단하는 설비</strong>입니다. 철거현장 등에서 발생되는 철스크랩의 경우 형상과 치수가 제각각이기에 적재와 보관이 어려운 문제점들이 발생됩니다. 길로틴은 부피와 모양이 다른 철스크랩을 1㎥이내 크기의 사각형태로 만들어 철스크랩 운반 시 물류비를 절감하고 제강사에서 원료 투입 시 장입성을 높입니다.
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* 미래를 위한 친환경 자원 */}
                    <div className="mb-6 md:mb-8">
                      <h4 className="text-base md:text-lg font-black text-blue-600 mb-2 md:mb-3">미래를 위한 친환경 자원</h4>
                      <img
                        src="/services/scrap-05.jpg"
                        alt="제철소"
                        className="w-full h-[250px] md:h-[400px] object-cover rounded-lg md:rounded-xl shadow-lg mb-3 md:mb-4"
                      />
                      <div className="bg-blue-50 p-4 md:p-6 rounded-lg md:rounded-xl">
                        <p className="text-gray-700 text-xs md:text-sm leading-relaxed mb-3 md:mb-4">
                          <strong>분리/정제된 철스크랩은 다시 철강의 원료로 쓰이며 지속가능한 발전에 기여하는 중요한 순환 자원으로 변신</strong>합니다. 철스크랩으로 새롭게 만들어진 철판, 철근, H빔 등의 철강 제품은 자동차, 가전, 조선, 건설 등 다양한 산업의 소재로 사용되고 일정 시간이 지나 수명이 다하면 또 다시 철스크랩으로 재활용될 겁니다.
                        </p>
                        <p className="text-gray-700 text-xs md:text-sm leading-relaxed">
                          또한 철스크랩은 분진, 침출수 발생이 적어 환경 오염 유발 가능성을 낮추고, 형상이나 특성의 변화 없이 간단한 분류 및 정제만으로 철강원료로 사용이 가능합니다. 이는 <strong className="text-orange-500">철광석을 원료로 사용하는 것보다 CO2배출 75% 감축 효과</strong>가 있습니다.
                        </p>
                      </div>
                    </div>

                    {/* 우리나라의 철스크랩 현황 */}
                    <div className="mb-6 md:mb-8">
                      <h4 className="text-base md:text-lg font-black text-blue-600 mb-2 md:mb-3">우리나라의 철스크랩 현황</h4>
                      <div className="bg-gray-50 p-4 md:p-6 rounded-lg md:rounded-xl">
                        <p className="text-gray-700 text-xs md:text-sm leading-relaxed mb-3 md:mb-4">
                          우리나라의 조강생산량(쇳물생산량)은 약 7천만톤으로 세계 5~6위를 할 정도로 철강을 많이 생산하는 국가입니다. 또한 인당 철강소비량도 약 1,100Kg으로 세계 1위를 차지합니다.
                        </p>
                        <p className="text-gray-700 text-xs md:text-sm leading-relaxed">
                          철강산업의 3대 원료 중 철광석, 원료탄은 많은 부분을 수입에 의존하고 있으나 <strong className="text-orange-500">철스크랩은 국내에서 공급 가능한 유일한 철강자원으로 국내 자급율이 80%를 상회</strong>하고 있습니다. 따라서 비교적 안정적으로 공급이 가능합니다.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Service Details - Only for 폐기물 처리 */}
                {selectedService.id === 6 && (
                  <div className="border-t border-gray-200 pt-4 md:pt-6 mb-6 md:mb-8">
                    <h3 className="text-lg md:text-xl font-black text-gray-900 mb-4 md:mb-6">폐기물 처리 과정</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-6 md:mb-8">
                      {/* 01 철거잔해물 */}
                      <div className="relative overflow-hidden rounded-lg md:rounded-xl shadow-lg group">
                        <img
                          src="/services/waste-01.jpg"
                          alt="철거잔해물"
                          className="w-full h-[150px] md:h-[200px] object-cover"
                        />
                        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-2 md:p-3">
                          <h4 className="text-xs md:text-sm font-black text-white">01. 철거잔해물</h4>
                        </div>
                      </div>

                      {/* 02 철거된 폐기물 */}
                      <div className="relative overflow-hidden rounded-lg md:rounded-xl shadow-lg group">
                        <img
                          src="/services/waste-02.jpg"
                          alt="철거된 폐기물"
                          className="w-full h-[150px] md:h-[200px] object-cover"
                        />
                        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-2 md:p-3">
                          <h4 className="text-xs md:text-sm font-black text-white">02. 철거된 폐기물</h4>
                        </div>
                      </div>

                      {/* 03 차로이동 */}
                      <div className="relative overflow-hidden rounded-lg md:rounded-xl shadow-lg group">
                        <img
                          src="/services/waste-03.jpg"
                          alt="차로이동"
                          className="w-full h-[150px] md:h-[200px] object-cover"
                        />
                        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-2 md:p-3">
                          <h4 className="text-xs md:text-sm font-black text-white">03. 차로이동</h4>
                        </div>
                      </div>

                      {/* 04 폐기물처리장 */}
                      <div className="relative overflow-hidden rounded-lg md:rounded-xl shadow-lg group">
                        <img
                          src="/services/waste-04.jpg"
                          alt="폐기물처리장"
                          className="w-full h-[150px] md:h-[200px] object-cover"
                        />
                        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-2 md:p-3">
                          <h4 className="text-xs md:text-sm font-black text-white">04. 폐기물처리장</h4>
                        </div>
                      </div>
                    </div>

                    {/* 다양한 폐기물처리 */}
                    <div className="mb-6 md:mb-8">
                      <h3 className="text-lg md:text-xl font-black text-gray-900 mb-3 md:mb-4">다양한 폐기물처리</h3>
                      <div className="bg-orange-50 p-4 md:p-6 rounded-lg md:rounded-xl mb-3 md:mb-4">
                        <p className="text-gray-700 text-xs md:text-sm leading-relaxed">
                          <strong className="text-orange-500 font-black">폐기물처리</strong>는 &ldquo;처리&rdquo;란 폐기물의 수집, 운반, 보관, 재활용, 처분을 말합니다. &ldquo;처분&rdquo;이란 폐기물의 소각(燒却)·중화(中和)·파쇄(破碎)·고형화(固形化) 등의 중간처분과 매립하거나 해역(海域)으로 배출하는 등의 최종처분을 말합니다.
                        </p>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
                        <div className="relative overflow-hidden rounded-lg md:rounded-xl shadow-lg">
                          <img
                            src="/services/waste-05.jpg"
                            alt="건축폐기물"
                            className="w-full h-[200px] md:h-[250px] object-cover"
                          />
                          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-3 md:p-4">
                            <h4 className="text-base md:text-lg font-black text-white">건축폐기물</h4>
                          </div>
                        </div>
                        <div className="relative overflow-hidden rounded-lg md:rounded-xl shadow-lg">
                          <img
                            src="/services/waste-06.jpg"
                            alt="사업장폐기물"
                            className="w-full h-[200px] md:h-[250px] object-cover"
                          />
                          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-3 md:p-4">
                            <h4 className="text-base md:text-lg font-black text-white">사업장폐기물</h4>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* 건축물폐기물 */}
                    <div className="mb-6 md:mb-8">
                      <h3 className="text-lg md:text-xl font-black text-gray-900 mb-3 md:mb-4">건축물폐기물</h3>
                      <div className="bg-gray-50 p-4 md:p-6 rounded-lg md:rounded-xl">
                        <ul className="space-y-2 md:space-y-3">
                          <li className="flex items-start gap-2 md:gap-3">
                            <span className="text-orange-500 font-black text-lg md:text-xl">•</span>
                            <span className="text-gray-700 text-xs md:text-sm">건설공사의 착공일까지 구청에 배출자신고를 하여야 하고</span>
                          </li>
                          <li className="flex items-start gap-2 md:gap-3">
                            <span className="text-orange-500 font-black text-lg md:text-xl">•</span>
                            <span className="text-gray-700 text-xs md:text-sm">수집·운반, 중간처리 등 행위시마다 폐기물간이인계서를 작성, 3년간 보관하여야 되며</span>
                          </li>
                          <li className="flex items-start gap-2 md:gap-3">
                            <span className="text-orange-500 font-black text-lg md:text-xl">•</span>
                            <span className="text-gray-700 text-xs md:text-sm">폐기물관리대장을 작성하여 최종기재한 날부터 3년간 보존하고</span>
                          </li>
                          <li className="flex items-start gap-2 md:gap-3">
                            <span className="text-orange-500 font-black text-lg md:text-xl">•</span>
                            <span className="text-gray-700 text-xs md:text-sm">기물 배출이 종료되면 15일 이내에 인터넷 &ldquo;올바로시스템(www.allbaro.or.kr)&rdquo;에 건설폐기물 및 처리실적 보고서를 제출</span>
                          </li>
                        </ul>
                      </div>
                    </div>

                    {/* 사업장폐기물 */}
                    <div className="mb-6 md:mb-8">
                      <h3 className="text-lg md:text-xl font-black text-gray-900 mb-3 md:mb-4">사업장폐기물</h3>
                      <div className="bg-gray-50 p-4 md:p-6 rounded-lg md:rounded-xl">
                        <p className="text-gray-700 text-xs md:text-sm leading-relaxed">
                          사업장 폐기물은 사업 활동 과정에서 발생하는 폐기물로, 생활 폐기물과 구분됩니다. 사업장 폐기물은 종류에 따라 지정 폐기물과 사업장 일반 폐기물로 나뉘며, 각각 다른 방식으로 관리됩니다. 폐기물 관리법에 따라 적절하게 처리해야 하며, 위반 시 벌금 또는 형사처벌을 받을 수 있습니다.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Service Details - Only for 원상복구 */}
                {selectedService.id === 5 && (
                  <div className="border-t border-gray-200 pt-4 md:pt-6 mb-6 md:mb-8">
                    <h3 className="text-lg md:text-xl font-black text-gray-900 mb-4 md:mb-6">적용 사례</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                      {/* Before */}
                      <div className="relative overflow-hidden rounded-lg md:rounded-xl shadow-lg">
                        <img
                          src="/services/restoration-before.jpg"
                          alt="철거 원상복구 전"
                          className="w-full h-[250px] md:h-[300px] object-cover"
                        />
                        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-3 md:p-4">
                          <h4 className="text-base md:text-xl font-black text-white">철거 원상복구 전</h4>
                        </div>
                      </div>

                      {/* After */}
                      <div className="relative overflow-hidden rounded-lg md:rounded-xl shadow-lg">
                        <img
                          src="/services/restoration-after.jpg"
                          alt="철거 후 원상복구"
                          className="w-full h-[250px] md:h-[300px] object-cover"
                        />
                        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-3 md:p-4">
                          <h4 className="text-base md:text-xl font-black text-white">철거 후 원상복구</h4>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Process Steps */}
                <div className="border-t border-gray-200 pt-4 md:pt-6 mb-6 md:mb-8">
                  <h3 className="text-lg md:text-xl font-black text-gray-900 mb-3 md:mb-4">작업 프로세스</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
                    <div className="p-3 md:p-4 bg-orange-50 rounded-lg md:rounded-xl">
                      <div className="text-2xl md:text-3xl font-black text-orange-500 mb-1 md:mb-2">01</div>
                      <h4 className="font-black text-gray-900 text-sm md:text-base mb-1">현장 조사</h4>
                      <p className="text-xs md:text-sm text-gray-600">현장 방문 및 상세 견적</p>
                    </div>
                    <div className="p-3 md:p-4 bg-orange-50 rounded-lg md:rounded-xl">
                      <div className="text-2xl md:text-3xl font-black text-orange-500 mb-1 md:mb-2">02</div>
                      <h4 className="font-black text-gray-900 text-sm md:text-base mb-1">안전 작업</h4>
                      <p className="text-xs md:text-sm text-gray-600">전문 장비와 인력 투입</p>
                    </div>
                    <div className="p-3 md:p-4 bg-orange-50 rounded-lg md:rounded-xl">
                      <div className="text-2xl md:text-3xl font-black text-orange-500 mb-1 md:mb-2">03</div>
                      <h4 className="font-black text-gray-900 text-sm md:text-base mb-1">완료 정리</h4>
                      <p className="text-xs md:text-sm text-gray-600">폐기물 처리 및 현장 정리</p>
                    </div>
                  </div>
                </div>

                {/* Benefits */}
                <div className="border-t border-gray-200 pt-4 md:pt-6 mb-6 md:mb-8">
                  <h3 className="text-lg md:text-xl font-black text-gray-900 mb-3 md:mb-4">경기금속.철거를 선택해야 하는 이유</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
                    <div className="flex items-start gap-2 md:gap-3 p-3 md:p-4 bg-gray-50 rounded-lg">
                      <span className="text-xl md:text-2xl">✅</span>
                      <div>
                        <h4 className="font-black text-gray-900 text-sm md:text-base mb-1">20년 경력</h4>
                        <p className="text-xs md:text-sm text-gray-600">3,800건 이상의 시공 경험</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2 md:gap-3 p-3 md:p-4 bg-gray-50 rounded-lg">
                      <span className="text-xl md:text-2xl">✅</span>
                      <div>
                        <h4 className="font-black text-gray-900 text-sm md:text-base mb-1">합리적 가격</h4>
                        <p className="text-xs md:text-sm text-gray-600">투명한 견적, 숨은 비용 없음</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2 md:gap-3 p-3 md:p-4 bg-gray-50 rounded-lg">
                      <span className="text-xl md:text-2xl">✅</span>
                      <div>
                        <h4 className="font-black text-gray-900 text-sm md:text-base mb-1">신속한 처리</h4>
                        <p className="text-xs md:text-sm text-gray-600">당일 견적, 빠른 착공</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2 md:gap-3 p-3 md:p-4 bg-gray-50 rounded-lg">
                      <span className="text-xl md:text-2xl">✅</span>
                      <div>
                        <h4 className="font-black text-gray-900 text-sm md:text-base mb-1">안전 최우선</h4>
                        <p className="text-xs md:text-sm text-gray-600">보험 가입 완료, 안전 관리</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* CTA Buttons */}
                <div className="flex flex-col md:flex-row gap-3 md:gap-4 pt-4 md:pt-6 border-t border-gray-200">
                  <a
                    href="#contact"
                    onClick={() => setSelectedService(null)}
                    className="flex-1 bg-orange-500 hover:bg-orange-600 text-white font-black px-6 md:px-8 py-3 md:py-4 text-base md:text-lg rounded-lg transition-all duration-200 hover:scale-105 shadow-xl shadow-orange-500/30 text-center"
                  >
                    무료 견적 문의하기
                  </a>
                  <a
                    href="tel:010-1234-5678"
                    className="flex-1 bg-gray-900 hover:bg-gray-800 text-white font-black px-6 md:px-8 py-3 md:py-4 text-base md:text-lg rounded-lg transition-all duration-200 hover:scale-105 shadow-xl text-center"
                  >
                    전화 상담하기
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
