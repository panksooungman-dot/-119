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
    <section id="services" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 text-center">
          <p className="text-orange-500 text-sm font-bold tracking-widest uppercase mb-4">서비스</p>
          <h2 className="text-4xl md:text-6xl font-black text-gray-900 leading-tight mb-6">
            전문 철거 서비스 <span className="text-orange-500">6가지 분야</span>
          </h2>
          <p className="text-gray-600 text-lg md:text-xl leading-relaxed max-w-3xl mx-auto">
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
        <div className="flex justify-center gap-2 mt-6">
          {services.map((_, index) => (
            <div
              key={index}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === activeIndex ? 'w-8 bg-orange-500' : 'w-2 bg-gray-300'
              }`}
            />
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-3 bg-gray-900 text-white hover:bg-orange-500 font-black px-10 py-5 text-lg transition-all duration-200 hover:scale-105 shadow-lg rounded-lg"
          >
            무료 견적 문의하기 <ArrowRight size={20} />
          </a>
        </div>

        {/* Service Detail Modal */}
        {selectedService && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
            onClick={() => setSelectedService(null)}
          >
            <div
              className="relative bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedService(null)}
                className="absolute top-4 right-4 z-10 bg-white/90 hover:bg-white rounded-full p-2 transition-all duration-200 hover:scale-110"
              >
                <svg className="w-6 h-6 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              {/* Image */}
              <div className="relative h-[400px] overflow-hidden rounded-t-2xl">
                <img
                  src={selectedService.image}
                  alt={selectedService.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>

                {/* Icon Badge */}
                <div className="absolute top-6 left-6">
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-500 text-white font-black rounded-lg shadow-lg">
                    {(() => {
                      const Icon = iconMap[selectedService.icon]
                      return <Icon size={20} />
                    })()}
                    <span>{selectedService.title}</span>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-8">
                <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-6">
                  {selectedService.title}
                </h2>

                <p className="text-gray-700 text-lg leading-relaxed mb-8">
                  {selectedService.description}
                </p>

                {/* Features */}
                <div className="border-t border-gray-200 pt-6 mb-8">
                  <h3 className="text-xl font-black text-gray-900 mb-4">주요 서비스 내용</h3>
                  <ul className="space-y-3">
                    {selectedService.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <span className="text-orange-500 font-black text-xl">•</span>
                        <span className="text-gray-700 font-semibold">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Service Details - Only for 건물 완전 철거 */}
                {selectedService.id === 1 && (
                  <div className="border-t border-gray-200 pt-6 mb-8">
                    <h3 className="text-xl font-black text-gray-900 mb-6">세부 서비스 안내</h3>
                    <div className="space-y-8">
                      {/* 01 건축물 완파 */}
                      <div className="flex flex-col md:flex-row gap-6 items-start">
                        <div className="flex-shrink-0 w-full md:w-[400px]">
                          <img
                            src="/services/building-01.jpg"
                            alt="건축물 완파"
                            className="w-full h-[250px] object-cover rounded-xl shadow-lg"
                          />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-3">
                            <span className="text-4xl font-black text-orange-500">01</span>
                            <h4 className="text-2xl font-black text-gray-900">
                              <span className="text-orange-500">건축물</span> 완파
                            </h4>
                          </div>
                          <p className="text-gray-700 leading-relaxed mb-3">
                            "건물 완파"는 건물을 완전히 철거하거나 파괴하는 것을 의미합니다. 이는 일반적으로 건축물의 수명이 다했거나, 재건축, 안전 문제 등으로 인해 진행됩니다. 철거 과정은 내부 철거, 외장재 해체, 골조 해체, 기초 해체 등의 단계를 거치며, 마지막에는 폐기물 처리까지 완료해야 합니다.
                          </p>
                          <p className="text-gray-700 leading-relaxed">
                            각종 폐기물 처리를 깔끔하게 수거하여 드립니다.
                          </p>
                        </div>
                      </div>

                      {/* 02 공장 철거 */}
                      <div className="flex flex-col md:flex-row gap-6 items-start">
                        <div className="flex-shrink-0 w-full md:w-[400px]">
                          <img
                            src="/services/building-02.jpg"
                            alt="공장 철거"
                            className="w-full h-[250px] object-cover rounded-xl shadow-lg"
                          />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-3">
                            <span className="text-4xl font-black text-orange-500">02</span>
                            <h4 className="text-2xl font-black text-gray-900">
                              <span className="text-orange-500">공장</span> 철거
                            </h4>
                          </div>
                          <p className="text-gray-700 leading-relaxed mb-3">
                            철거비용을 책정할때 작업환경, 장비사용여부, 인건비, 폐기물처리비 등 작업의 현태 및 난이도 등 여러가지 조건에 따라서 견적이 책정됩니다
                          </p>
                          <p className="text-gray-700 leading-relaxed">
                            여기에 따른 폐기물 처리까지 완벽하게 처리하여드립니다.
                          </p>
                        </div>
                      </div>

                      {/* 03 아파트 철거 */}
                      <div className="flex flex-col md:flex-row gap-6 items-start">
                        <div className="flex-shrink-0 w-full md:w-[400px]">
                          <img
                            src="/services/building-03.jpg"
                            alt="아파트 철거"
                            className="w-full h-[250px] object-cover rounded-xl shadow-lg"
                          />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-3">
                            <span className="text-4xl font-black text-orange-500">03</span>
                            <h4 className="text-2xl font-black text-gray-900">
                              <span className="text-orange-500">아파트</span> 철거
                            </h4>
                          </div>
                          <p className="text-gray-700 leading-relaxed">
                            기계식 공법에 비해 철거 기간을 대폭 줄일 수 있고 비용도 30% 이상 절감되며 더 안전하다는 평가를 받습니다.
                          </p>
                        </div>
                      </div>

                      {/* 04 주택 철거 */}
                      <div className="flex flex-col md:flex-row gap-6 items-start">
                        <div className="flex-shrink-0 w-full md:w-[400px]">
                          <img
                            src="/services/building-04.jpg"
                            alt="주택 철거"
                            className="w-full h-[250px] object-cover rounded-xl shadow-lg"
                          />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-3">
                            <span className="text-4xl font-black text-orange-500">04</span>
                            <h4 className="text-2xl font-black text-gray-900">
                              <span className="text-orange-500">주택</span> 철거
                            </h4>
                          </div>
                          <p className="text-gray-700 leading-relaxed mb-3">
                            주택 철거는 건축물 해체 신고와 절차를 따라야 하며, 폐기물 처리와 안전 관리에 유의해야 합니다. 철거 비용은 건물의 규모, 구조, 폐기물 처리 등에 따라 달라질 수 있습니다.
                          </p>
                          <p className="text-gray-700 leading-relaxed">
                            각종 폐기물처리를 깔끔하게 처리하여 드립니다.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Service Details - Only for 부분 철거 */}
                {selectedService.id === 3 && (
                  <div className="border-t border-gray-200 pt-6 mb-8">
                    <h3 className="text-xl font-black text-gray-900 mb-6">세부 서비스 안내</h3>
                    <div className="space-y-8">
                      {/* 01 사무실 철거 */}
                      <div className="flex flex-col md:flex-row gap-6 items-start">
                        <div className="flex-shrink-0 w-full md:w-[400px]">
                          <img
                            src="/services/partial-01.jpg"
                            alt="사무실 철거"
                            className="w-full h-[250px] object-cover rounded-xl shadow-lg"
                          />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-3">
                            <span className="text-4xl font-black text-orange-500">01</span>
                            <h4 className="text-2xl font-black text-gray-900">
                              <span className="text-orange-500">사무실</span> 철거
                            </h4>
                          </div>
                          <p className="text-gray-700 leading-relaxed mb-3">
                            사무실 철거는 사무 공간을 비우고 원래 상태로 되돌리는 작업으로, 크게 철거와 원상복구로 나눌 수 있습니다. 철거는 사무실 내부의 모든 설비, 비품, 가구 등을 제거하는 과정이고, 원상복구는 철거 후 임대 계약 조건에 따라 사무실을 원래 상태로 복구하는 것을 의미합니다.
                          </p>
                          <p className="text-gray-700 leading-relaxed">
                            폐기물철거 깔끔하게 처리하여 드립니다.
                          </p>
                        </div>
                      </div>

                      {/* 02 칸막이 철거 */}
                      <div className="flex flex-col md:flex-row gap-6 items-start">
                        <div className="flex-shrink-0 w-full md:w-[400px]">
                          <img
                            src="/services/partial-02.jpg"
                            alt="칸막이 철거"
                            className="w-full h-[250px] object-cover rounded-xl shadow-lg"
                          />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-3">
                            <span className="text-4xl font-black text-orange-500">02</span>
                            <h4 className="text-2xl font-black text-gray-900">
                              <span className="text-orange-500">칸막이</span> 철거
                            </h4>
                          </div>
                          <p className="text-gray-700 leading-relaxed">
                            칸막이 철거란 건물이나 공간 내부의 칸막이 벽을 허물거나 제거하는 작업을 말합니다. 사무실, 상가, 주택 등 다양한 공간에서 공간 분할을 위해 설치된 칸막이를 제거하여 공간을 넓히거나 용도를 변경하기 위해 실시됩니다.
                          </p>
                        </div>
                      </div>

                      {/* 03 학원 철거 */}
                      <div className="flex flex-col md:flex-row gap-6 items-start">
                        <div className="flex-shrink-0 w-full md:w-[400px]">
                          <img
                            src="/services/partial-03.jpg"
                            alt="학원 철거"
                            className="w-full h-[250px] object-cover rounded-xl shadow-lg"
                          />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-3">
                            <span className="text-4xl font-black text-orange-500">03</span>
                            <h4 className="text-2xl font-black text-gray-900">
                              <span className="text-orange-500">학원</span> 철거
                            </h4>
                          </div>
                          <p className="text-gray-700 leading-relaxed">
                            학원철거란 학원 시설이나 내부 인테리어를 철거하고 원래의 상태로 되돌리는 작업을 의미합니다. 학원 운영 종료 후 원상 복구를 위해 진행되거나, 다른 용도로 공간을 변경하기 위해 필요합니다.
                          </p>
                        </div>
                      </div>

                      {/* 04 내부 철거 */}
                      <div className="flex flex-col md:flex-row gap-6 items-start">
                        <div className="flex-shrink-0 w-full md:w-[400px]">
                          <img
                            src="/services/partial-04.jpg"
                            alt="내부 철거"
                            className="w-full h-[250px] object-cover rounded-xl shadow-lg"
                          />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-3">
                            <span className="text-4xl font-black text-orange-500">04</span>
                            <h4 className="text-2xl font-black text-gray-900">
                              <span className="text-orange-500">내부</span> 철거
                            </h4>
                          </div>
                          <p className="text-gray-700 leading-relaxed">
                            내부철거란 건물이나 시설의 내부 구조물을 철거하는 작업을 의미합니다. 여기에는 벽, 천장, 바닥, 칸막이, 설비, 마감재 등을 철거하는 작업이 포함됩니다. 특히 인테리어 변경이나 리모델링, 또는 원상복구 과정에서 주로 진행됩니다.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Service Details - Only for 인테리어 철거 */}
                {selectedService.id === 2 && (
                  <div className="border-t border-gray-200 pt-6 mb-8">
                    <h3 className="text-xl font-black text-gray-900 mb-6">세부 서비스 안내</h3>
                    <div className="space-y-8">
                      {/* 01 인테리어 철거 */}
                      <div className="flex flex-col md:flex-row gap-6 items-start">
                        <div className="flex-shrink-0 w-full md:w-[400px]">
                          <img
                            src="/services/interior-01.jpg"
                            alt="인테리어 철거"
                            className="w-full h-[250px] object-cover rounded-xl shadow-lg"
                          />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-3">
                            <span className="text-4xl font-black text-orange-500">01</span>
                            <h4 className="text-2xl font-black text-gray-900">
                              <span className="text-orange-500">인테리어</span> 철거
                            </h4>
                          </div>
                          <p className="text-gray-700 leading-relaxed">
                            인테리어 철거란 : 천장재, 바닥재, 칸막이, 벽면 마감재, 주방, 화장실 등 용도에 맞게 시설되어 있는 인테리어를 철거하는 작업입니다
                          </p>
                        </div>
                      </div>

                      {/* 02 매장 철거 */}
                      <div className="flex flex-col md:flex-row gap-6 items-start">
                        <div className="flex-shrink-0 w-full md:w-[400px]">
                          <img
                            src="/services/interior-02.jpg"
                            alt="매장 철거"
                            className="w-full h-[250px] object-cover rounded-xl shadow-lg"
                          />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-3">
                            <span className="text-4xl font-black text-orange-500">02</span>
                            <h4 className="text-2xl font-black text-gray-900">
                              <span className="text-orange-500">매장</span> 철거
                            </h4>
                          </div>
                          <p className="text-gray-700 leading-relaxed">
                            매장 철거는 폐업하거나 매장 공간을 변경할 때 필요한 작업으로, 내부 시설 및 구조물 등을 철거하고 원상 복구하는 것을 포함합니다. 철거 범위는 가벽, 바닥, 천장, 전기 설비, 간판, 시트지 등 다양하며, 필요에 따라 폐기물 처리까지 진행됩니다.
                          </p>
                        </div>
                      </div>

                      {/* 03 노래방 철거 */}
                      <div className="flex flex-col md:flex-row gap-6 items-start">
                        <div className="flex-shrink-0 w-full md:w-[400px]">
                          <img
                            src="/services/interior-03.jpg"
                            alt="노래방 철거"
                            className="w-full h-[250px] object-cover rounded-xl shadow-lg"
                          />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-3">
                            <span className="text-4xl font-black text-orange-500">03</span>
                            <h4 className="text-2xl font-black text-gray-900">
                              <span className="text-orange-500">노래방</span> 철거
                            </h4>
                          </div>
                          <p className="text-gray-700 leading-relaxed">
                            노래방 철거는 노래방 기기 및 내부 시설 전체를 제거하는 작업으로, 철거 비용은 평수, 철거 범위, 폐기물 처리 방식 등에 따라 달라집니다. 일반적으로 평당 10만원 이상의 비용이 발생할 수 있으며, 전문 철거 업체를 통해 안전하고 신속하게 진행하는 것이 좋습니다.
                          </p>
                        </div>
                      </div>

                      {/* 04 아파트 인테리어철거 */}
                      <div className="flex flex-col md:flex-row gap-6 items-start">
                        <div className="flex-shrink-0 w-full md:w-[400px]">
                          <img
                            src="/services/interior-04.jpg"
                            alt="아파트 인테리어철거"
                            className="w-full h-[250px] object-cover rounded-xl shadow-lg"
                          />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-3">
                            <span className="text-4xl font-black text-orange-500">04</span>
                            <h4 className="text-2xl font-black text-gray-900">
                              <span className="text-orange-500">아파트</span> 인테리어철거
                            </h4>
                          </div>
                          <p className="text-gray-700 leading-relaxed">
                            아파트 인테리어 철거는 기존 마감재(벽지, 바닥재, 타일, 샷시 등)와 설비(배관, 전기 등)를 제거하는 작업입니다. 철거는 인테리어 공사에서 중요한 첫 단계이며, 철거 범위와 방식에 따라 비용과 시간이 달라집니다. 일반적으로 평당 5만원~15만원 정도의 비용이 발생하며, 철거 범위와 난이도에 따라 비용은 더 늘어날 수 있습니다.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Service Details - Only for 폐기물 처리 */}
                {selectedService.id === 6 && (
                  <div className="border-t border-gray-200 pt-6 mb-8">
                    <h3 className="text-xl font-black text-gray-900 mb-6">폐기물 처리 과정</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                      {/* 01 철거잔해물 */}
                      <div className="relative overflow-hidden rounded-xl shadow-lg group">
                        <img
                          src="/services/waste-01.jpg"
                          alt="철거잔해물"
                          className="w-full h-[200px] object-cover"
                        />
                        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-3">
                          <h4 className="text-sm font-black text-white">01. 철거잔해물</h4>
                        </div>
                      </div>

                      {/* 02 철거된 폐기물 */}
                      <div className="relative overflow-hidden rounded-xl shadow-lg group">
                        <img
                          src="/services/waste-02.jpg"
                          alt="철거된 폐기물"
                          className="w-full h-[200px] object-cover"
                        />
                        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-3">
                          <h4 className="text-sm font-black text-white">02. 철거된 폐기물</h4>
                        </div>
                      </div>

                      {/* 03 차로이동 */}
                      <div className="relative overflow-hidden rounded-xl shadow-lg group">
                        <img
                          src="/services/waste-03.jpg"
                          alt="차로이동"
                          className="w-full h-[200px] object-cover"
                        />
                        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-3">
                          <h4 className="text-sm font-black text-white">03. 차로이동</h4>
                        </div>
                      </div>

                      {/* 04 폐기물처리장 */}
                      <div className="relative overflow-hidden rounded-xl shadow-lg group">
                        <img
                          src="/services/waste-04.jpg"
                          alt="폐기물처리장"
                          className="w-full h-[200px] object-cover"
                        />
                        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-3">
                          <h4 className="text-sm font-black text-white">04. 폐기물처리장</h4>
                        </div>
                      </div>
                    </div>

                    {/* 다양한 폐기물처리 */}
                    <div className="mb-8">
                      <h3 className="text-xl font-black text-gray-900 mb-4">다양한 폐기물처리</h3>
                      <div className="bg-orange-50 p-6 rounded-xl mb-4">
                        <p className="text-gray-700 leading-relaxed">
                          <strong className="text-orange-500 font-black">폐기물처리</strong>는 "처리"란 폐기물의 수집, 운반, 보관, 재활용, 처분을 말합니다. "처분"이란 폐기물의 소각(燒却)·중화(中和)·파쇄(破碎)·고형화(固形化) 등의 중간처분과 매립하거나 해역(海域)으로 배출하는 등의 최종처분을 말합니다.
                        </p>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="relative overflow-hidden rounded-xl shadow-lg">
                          <img
                            src="/services/waste-05.jpg"
                            alt="건축폐기물"
                            className="w-full h-[250px] object-cover"
                          />
                          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                            <h4 className="text-lg font-black text-white">건축폐기물</h4>
                          </div>
                        </div>
                        <div className="relative overflow-hidden rounded-xl shadow-lg">
                          <img
                            src="/services/waste-06.jpg"
                            alt="사업장폐기물"
                            className="w-full h-[250px] object-cover"
                          />
                          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                            <h4 className="text-lg font-black text-white">사업장폐기물</h4>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* 건축물폐기물 */}
                    <div className="mb-8">
                      <h3 className="text-xl font-black text-gray-900 mb-4">건축물폐기물</h3>
                      <div className="bg-gray-50 p-6 rounded-xl">
                        <ul className="space-y-3">
                          <li className="flex items-start gap-3">
                            <span className="text-orange-500 font-black text-xl">•</span>
                            <span className="text-gray-700">건설공사의 착공일까지 구청에 배출자신고를 하여야 하고</span>
                          </li>
                          <li className="flex items-start gap-3">
                            <span className="text-orange-500 font-black text-xl">•</span>
                            <span className="text-gray-700">수집·운반, 중간처리 등 행위시마다 폐기물간이인계서를 작성, 3년간 보관하여야 되며</span>
                          </li>
                          <li className="flex items-start gap-3">
                            <span className="text-orange-500 font-black text-xl">•</span>
                            <span className="text-gray-700">폐기물관리대장을 작성하여 최종기재한 날부터 3년간 보존하고</span>
                          </li>
                          <li className="flex items-start gap-3">
                            <span className="text-orange-500 font-black text-xl">•</span>
                            <span className="text-gray-700">기물 배출이 종료되면 15일 이내에 인터넷 "올바로시스템(www.allbaro.or.kr)"에 건설폐기물 및 처리실적 보고서를 제출</span>
                          </li>
                        </ul>
                      </div>
                    </div>

                    {/* 사업장폐기물 */}
                    <div className="mb-8">
                      <h3 className="text-xl font-black text-gray-900 mb-4">사업장폐기물</h3>
                      <div className="bg-gray-50 p-6 rounded-xl">
                        <p className="text-gray-700 leading-relaxed">
                          사업장 폐기물은 사업 활동 과정에서 발생하는 폐기물로, 생활 폐기물과 구분됩니다. 사업장 폐기물은 종류에 따라 지정 폐기물과 사업장 일반 폐기물로 나뉘며, 각각 다른 방식으로 관리됩니다. 폐기물 관리법에 따라 적절하게 처리해야 하며, 위반 시 벌금 또는 형사처벌을 받을 수 있습니다.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Service Details - Only for 원상복구 */}
                {selectedService.id === 5 && (
                  <div className="border-t border-gray-200 pt-6 mb-8">
                    <h3 className="text-xl font-black text-gray-900 mb-6">적용 사례</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Before */}
                      <div className="relative overflow-hidden rounded-xl shadow-lg">
                        <img
                          src="/services/restoration-before.jpg"
                          alt="철거 원상복구 전"
                          className="w-full h-[300px] object-cover"
                        />
                        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                          <h4 className="text-xl font-black text-white">철거 원상복구 전</h4>
                        </div>
                      </div>

                      {/* After */}
                      <div className="relative overflow-hidden rounded-xl shadow-lg">
                        <img
                          src="/services/restoration-after.jpg"
                          alt="철거 후 원상복구"
                          className="w-full h-[300px] object-cover"
                        />
                        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                          <h4 className="text-xl font-black text-white">철거 후 원상복구</h4>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Process Steps */}
                <div className="border-t border-gray-200 pt-6 mb-8">
                  <h3 className="text-xl font-black text-gray-900 mb-4">작업 프로세스</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-4 bg-orange-50 rounded-xl">
                      <div className="text-3xl font-black text-orange-500 mb-2">01</div>
                      <h4 className="font-black text-gray-900 mb-1">현장 조사</h4>
                      <p className="text-sm text-gray-600">현장 방문 및 상세 견적</p>
                    </div>
                    <div className="p-4 bg-orange-50 rounded-xl">
                      <div className="text-3xl font-black text-orange-500 mb-2">02</div>
                      <h4 className="font-black text-gray-900 mb-1">안전 작업</h4>
                      <p className="text-sm text-gray-600">전문 장비와 인력 투입</p>
                    </div>
                    <div className="p-4 bg-orange-50 rounded-xl">
                      <div className="text-3xl font-black text-orange-500 mb-2">03</div>
                      <h4 className="font-black text-gray-900 mb-1">완료 정리</h4>
                      <p className="text-sm text-gray-600">폐기물 처리 및 현장 정리</p>
                    </div>
                  </div>
                </div>

                {/* Benefits */}
                <div className="border-t border-gray-200 pt-6 mb-8">
                  <h3 className="text-xl font-black text-gray-900 mb-4">경기금속.철거를 선택해야 하는 이유</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
                      <span className="text-2xl">✅</span>
                      <div>
                        <h4 className="font-black text-gray-900 mb-1">20년 경력</h4>
                        <p className="text-sm text-gray-600">3,800건 이상의 시공 경험</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
                      <span className="text-2xl">✅</span>
                      <div>
                        <h4 className="font-black text-gray-900 mb-1">합리적 가격</h4>
                        <p className="text-sm text-gray-600">투명한 견적, 숨은 비용 없음</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
                      <span className="text-2xl">✅</span>
                      <div>
                        <h4 className="font-black text-gray-900 mb-1">신속한 처리</h4>
                        <p className="text-sm text-gray-600">당일 견적, 빠른 착공</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
                      <span className="text-2xl">✅</span>
                      <div>
                        <h4 className="font-black text-gray-900 mb-1">안전 최우선</h4>
                        <p className="text-sm text-gray-600">보험 가입 완료, 안전 관리</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* CTA Buttons */}
                <div className="flex flex-col md:flex-row gap-4 pt-6 border-t border-gray-200">
                  <a
                    href="#contact"
                    onClick={() => setSelectedService(null)}
                    className="flex-1 bg-orange-500 hover:bg-orange-600 text-white font-black px-8 py-4 text-lg rounded-lg transition-all duration-200 hover:scale-105 shadow-xl shadow-orange-500/30 text-center"
                  >
                    무료 견적 문의하기
                  </a>
                  <a
                    href="tel:010-1234-5678"
                    className="flex-1 bg-gray-900 hover:bg-gray-800 text-white font-black px-8 py-4 text-lg rounded-lg transition-all duration-200 hover:scale-105 shadow-xl text-center"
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
