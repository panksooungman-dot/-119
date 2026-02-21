'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { portfolios } from '@/state/company'

gsap.registerPlugin(ScrollTrigger)

const categories = ['전체', '건물 완전 철거', '인테리어 철거', '원상복구', '금속·스크랩 처리']

export default function PortfolioSection() {
  const [activeCategory, setActiveCategory] = useState('')
  const sectionRef = useRef<HTMLDivElement>(null)
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)
  const [selectedPortfolio, setSelectedPortfolio] = useState<typeof portfolios[0] | null>(null)

  const filtered = activeCategory === '전체'
    ? portfolios
    : portfolios.filter((p) => p.category === activeCategory)

  const scrollTo = (direction: 'left' | 'right') => {
    const container = scrollContainerRef.current
    if (!container) return

    const cardWidth = 350 + 16 // card width + gap
    const scrollAmount = direction === 'left' ? -cardWidth : cardWidth

    container.scrollBy({
      left: scrollAmount,
      behavior: 'smooth',
    })
  }

  useEffect(() => {
    const cards = sectionRef.current?.querySelectorAll('.title-anim')
    if (!cards) return

    gsap.fromTo(
      cards,
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
      }
    )
  }, [])

  useEffect(() => {
    const container = scrollContainerRef.current
    if (!container) return

    const handleScroll = () => {
      const scrollLeft = container.scrollLeft
      const cardWidth = 350 + 16 // card width + gap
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

  useEffect(() => {
    // Reset scroll position when category changes
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollLeft = 0
      setActiveIndex(0)
    }
  }, [activeCategory])

  return (
    <section id="portfolio" className="py-24 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto" ref={sectionRef}>
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block mb-6">
            <p className="title-anim text-orange-500 text-sm font-bold tracking-widest uppercase px-6 py-3 bg-orange-50 rounded-full border-2 border-orange-200">
              Portfolio
            </p>
          </div>
          <h2 className="title-anim text-5xl md:text-7xl font-black text-gray-900 mb-6 leading-tight">
            완성된 <span className="text-orange-500">시공사례</span>
          </h2>
          <p className="title-anim text-gray-600 text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed font-semibold">
            20년 경력의 전문성으로 완성한 <span className="text-orange-500 font-black">3,800개</span> 이상의 프로젝트
          </p>
        </div>

        {/* Category filter */}
        <div className="mb-14">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-4 max-w-6xl mx-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-5 text-base md:text-lg font-black transition-all duration-300 rounded-lg whitespace-nowrap ${
                  activeCategory === cat
                    ? 'bg-orange-500 text-white shadow-xl scale-105'
                    : 'bg-white text-gray-900 hover:bg-orange-50 shadow-md hover:scale-102 border-2 border-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Guide Message - Show when no category is selected */}
        {!activeCategory && (
          <div className="text-center py-20 bg-gradient-to-br from-orange-50 to-white rounded-2xl border-2 border-orange-200">
            <div className="max-w-2xl mx-auto px-6">
              <div className="mb-6">
                <span className="text-6xl">👆</span>
              </div>
              <h3 className="text-3xl md:text-4xl font-black text-gray-900 mb-4">
                시공사례를 확인하세요
              </h3>
              <p className="text-lg md:text-xl text-gray-600 font-semibold mb-8">
                위의 카테고리를 클릭하시면<br className="md:hidden" />
                <span className="text-orange-500 font-black"> 실제 시공사례</span>를 확인하실 수 있습니다
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg shadow-md">
                  <span className="text-2xl">🏗️</span>
                  <span className="font-bold text-gray-700">건물 완전 철거</span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg shadow-md">
                  <span className="text-2xl">🔨</span>
                  <span className="font-bold text-gray-700">인테리어 철거</span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg shadow-md">
                  <span className="text-2xl">♻️</span>
                  <span className="font-bold text-gray-700">금속·스크랩</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Portfolio Grid - Only show when category is selected */}
        {activeCategory && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {filtered.slice(0, 20).map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedPortfolio(item)}
              className="portfolio-card group relative overflow-hidden bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 border-2 border-gray-100 hover:border-orange-200 cursor-pointer"
            >
              <div className="relative h-[220px] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                {/* Gradient overlay always visible */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

                {/* Category badge on image */}
                <div className="absolute top-3 left-3">
                  <span className="inline-block px-3 py-1.5 text-xs bg-orange-500 text-white font-black rounded-lg shadow-lg">
                    {item.category}
                  </span>
                </div>

                {/* Title overlay on image */}
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                  <h3 className="text-base font-black mb-2 leading-tight">{item.title}</h3>
                  <div className="flex gap-4 text-xs font-semibold">
                    <div className="flex items-center gap-1">
                      <span className="text-orange-400">📏</span>
                      <span>{item.area}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="text-orange-400">⏱️</span>
                      <span>{item.duration}</span>
                    </div>
                  </div>
                </div>

                {/* Hover detail overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-orange-600 via-orange-500/90 to-orange-400/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="text-center text-white p-4">
                    <p className="text-lg font-black mb-2">프로젝트 상세</p>
                    <p className="text-xs font-semibold opacity-90">클릭하여 자세히 보기</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
          </div>
        )}

        {/* Modal */}
        {selectedPortfolio && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
            onClick={() => setSelectedPortfolio(null)}
          >
            <div
              className="relative bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedPortfolio(null)}
                className="absolute top-4 right-4 z-10 bg-white/90 hover:bg-white rounded-full p-2 transition-all duration-200 hover:scale-110"
              >
                <svg className="w-6 h-6 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              {/* Image */}
              <div className="relative h-[400px] overflow-hidden rounded-t-2xl">
                <img
                  src={selectedPortfolio.image}
                  alt={selectedPortfolio.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>

                {/* Category Badge */}
                <div className="absolute top-6 left-6">
                  <span className="inline-block px-4 py-2 text-sm bg-orange-500 text-white font-black rounded-lg shadow-lg">
                    {selectedPortfolio.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-8">
                <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-6">
                  {selectedPortfolio.title}
                </h2>

                <div className="grid grid-cols-2 gap-6 mb-8">
                  <div className="flex items-center gap-3 p-4 bg-orange-50 rounded-xl">
                    <span className="text-3xl">📏</span>
                    <div>
                      <p className="text-xs text-gray-600 font-semibold">시공 면적</p>
                      <p className="text-xl font-black text-gray-900">{selectedPortfolio.area}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-4 bg-orange-50 rounded-xl">
                    <span className="text-3xl">⏱️</span>
                    <div>
                      <p className="text-xs text-gray-600 font-semibold">공사 기간</p>
                      <p className="text-xl font-black text-gray-900">{selectedPortfolio.duration}</p>
                    </div>
                  </div>
                </div>

                {/* Project Details */}
                <div className="border-t border-gray-200 pt-6">
                  <h3 className="text-xl font-black text-gray-900 mb-4">프로젝트 상세</h3>
                  <div className="space-y-3 text-gray-700">
                    <p className="flex items-start gap-3">
                      <span className="text-orange-500 font-black">•</span>
                      <span className="font-semibold">안전한 철거 계획 수립 및 실행</span>
                    </p>
                    <p className="flex items-start gap-3">
                      <span className="text-orange-500 font-black">•</span>
                      <span className="font-semibold">전문 인력 투입으로 신속한 작업 완료</span>
                    </p>
                    <p className="flex items-start gap-3">
                      <span className="text-orange-500 font-black">•</span>
                      <span className="font-semibold">폐기물 적법 처리 및 현장 정리</span>
                    </p>
                    <p className="flex items-start gap-3">
                      <span className="text-orange-500 font-black">•</span>
                      <span className="font-semibold">고객 만족을 최우선으로 하는 서비스</span>
                    </p>
                  </div>
                </div>

                {/* CTA Button */}
                <div className="mt-8 pt-6 border-t border-gray-200">
                  <a
                    href="#contact"
                    onClick={() => setSelectedPortfolio(null)}
                    className="block w-full bg-orange-500 hover:bg-orange-600 text-white font-black px-8 py-4 text-lg rounded-lg transition-all duration-200 hover:scale-105 shadow-xl shadow-orange-500/30 text-center"
                  >
                    무료 견적 문의하기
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
