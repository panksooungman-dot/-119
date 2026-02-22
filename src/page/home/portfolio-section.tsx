'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { portfolios } from '@/state/company'

gsap.registerPlugin(ScrollTrigger)

const categories = ['전체', '건물 완전 철거', '인테리어 철거', '원상복구', '금속·스크랩 처리']

export default function PortfolioSection() {
  const [activeCategory, setActiveCategory] = useState('전체')
  const sectionRef = useRef<HTMLDivElement>(null)
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)
  const [selectedPortfolio, setSelectedPortfolio] = useState<typeof portfolios[0] | null>(null)
  const [displayCounts, setDisplayCounts] = useState<Record<string, number>>({
    '전체': 12,
    '건물 완전 철거': 12,
    '인테리어 철거': 12,
    '원상복구': 12,
    '금속·스크랩 처리': 12,
  })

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

  const handleLoadMore = () => {
    setDisplayCounts((prev) => ({
      ...prev,
      [activeCategory]: prev[activeCategory] + 12,
    }))
  }

  const currentDisplayCount = displayCounts[activeCategory] || 12

  return (
    <section id="portfolio" className="py-12 md:py-24 px-4 md:px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto" ref={sectionRef}>
        {/* Header */}
        <div className="text-center mb-8 md:mb-16">
          <div className="inline-block mb-3 md:mb-6">
            <p className="title-anim text-orange-500 text-xs md:text-sm font-bold tracking-widest uppercase px-4 md:px-6 py-2 md:py-3 bg-orange-50 rounded-full border-2 border-orange-200">
              Portfolio
            </p>
          </div>
          <h2 className="title-anim text-3xl md:text-5xl lg:text-7xl font-black text-gray-900 mb-3 md:mb-6 leading-tight">
            완성된 <span className="text-orange-500">시공사례</span>
          </h2>
          <p className="title-anim text-gray-600 text-base md:text-xl lg:text-2xl max-w-3xl mx-auto leading-relaxed font-semibold px-2">
            20년 경력의 전문성으로 완성한 <span className="text-orange-500 font-black">3,800개</span> 이상의 프로젝트
          </p>
        </div>

        {/* Category filter */}
        <div className="mb-8 md:mb-14">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-2 md:gap-4 max-w-6xl mx-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 md:px-6 py-3 md:py-5 text-sm md:text-base lg:text-lg font-black transition-all duration-300 rounded-lg whitespace-nowrap ${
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
          <div className="text-center py-10 md:py-20 bg-gradient-to-br from-orange-50 to-white rounded-xl md:rounded-2xl border-2 border-orange-200">
            <div className="max-w-2xl mx-auto px-4 md:px-6">
              <div className="mb-4 md:mb-6">
                <span className="text-4xl md:text-6xl">👆</span>
              </div>
              <h3 className="text-2xl md:text-3xl lg:text-4xl font-black text-gray-900 mb-3 md:mb-4">
                시공사례를 확인하세요
              </h3>
              <p className="text-base md:text-lg lg:text-xl text-gray-600 font-semibold mb-6 md:mb-8">
                위의 카테고리를 클릭하시면<br className="md:hidden" />
                <span className="text-orange-500 font-black"> 실제 시공사례</span>를 확인하실 수 있습니다
              </p>
              <div className="flex flex-wrap justify-center gap-2 md:gap-3">
                <div className="flex items-center gap-1.5 md:gap-2 px-3 md:px-4 py-1.5 md:py-2 bg-white rounded-lg shadow-md">
                  <span className="text-xl md:text-2xl">🏗️</span>
                  <span className="font-bold text-gray-700 text-sm md:text-base">건물 완전 철거</span>
                </div>
                <div className="flex items-center gap-1.5 md:gap-2 px-3 md:px-4 py-1.5 md:py-2 bg-white rounded-lg shadow-md">
                  <span className="text-xl md:text-2xl">🔨</span>
                  <span className="font-bold text-gray-700 text-sm md:text-base">인테리어 철거</span>
                </div>
                <div className="flex items-center gap-1.5 md:gap-2 px-3 md:px-4 py-1.5 md:py-2 bg-white rounded-lg shadow-md">
                  <span className="text-xl md:text-2xl">♻️</span>
                  <span className="font-bold text-gray-700 text-sm md:text-base">금속·스크랩</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Portfolio Grid - Only show when category is selected */}
        {activeCategory && (
          <>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4 lg:gap-6">
          {filtered.slice(0, currentDisplayCount).map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedPortfolio(item)}
              className="portfolio-card group relative overflow-hidden bg-white rounded-xl md:rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 border-2 border-gray-100 hover:border-orange-200 cursor-pointer"
            >
              <div className="relative h-[180px] md:h-[220px] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                {/* Gradient overlay always visible */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

                {/* Category badge on image */}
                <div className="absolute top-2 md:top-3 left-2 md:left-3">
                  <span className="inline-block px-2 md:px-3 py-1 md:py-1.5 text-[10px] md:text-xs bg-orange-500 text-white font-black rounded-md md:rounded-lg shadow-lg">
                    {item.category}
                  </span>
                </div>

                {/* Title overlay on image */}
                <div className="absolute bottom-0 left-0 right-0 p-2 md:p-4 text-white">
                  <h3 className="text-sm md:text-base font-black mb-1 md:mb-2 leading-tight">{item.title}</h3>
                  <div className="flex gap-2 md:gap-4 text-[10px] md:text-xs font-semibold">
                    <div className="flex items-center gap-0.5 md:gap-1">
                      <span className="text-orange-400">📏</span>
                      <span>{item.area}</span>
                    </div>
                    <div className="flex items-center gap-0.5 md:gap-1">
                      <span className="text-orange-400">⏱️</span>
                      <span>{item.duration}</span>
                    </div>
                  </div>
                </div>

                {/* Hover detail overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-orange-600 via-orange-500/90 to-orange-400/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="text-center text-white p-3 md:p-4">
                    <p className="text-base md:text-lg font-black mb-1 md:mb-2">프로젝트 상세</p>
                    <p className="text-[10px] md:text-xs font-semibold opacity-90">클릭하여 자세히 보기</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
          </div>

          {/* Load More Button */}
          {currentDisplayCount < filtered.length && (
            <div className="text-center mt-8 md:mt-12">
              <button
                onClick={handleLoadMore}
                className="inline-flex items-center gap-2 md:gap-3 bg-orange-500 hover:bg-orange-600 text-white font-black px-8 md:px-12 py-4 md:py-5 text-base md:text-lg rounded-lg transition-all duration-200 hover:scale-105 shadow-xl"
              >
                <span>더보기</span>
                <ChevronRight size={20} className="md:w-6 md:h-6" />
                <span className="text-sm md:text-base font-semibold">
                  ({currentDisplayCount}/{filtered.length})
                </span>
              </button>
            </div>
          )}
          </>
        )}

        {/* Modal */}
        {selectedPortfolio && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
            onClick={() => setSelectedPortfolio(null)}
          >
            <div
              className="relative bg-white rounded-xl md:rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedPortfolio(null)}
                className="absolute top-2 right-2 md:top-4 md:right-4 z-10 bg-white/90 hover:bg-white rounded-full p-2 transition-all duration-200 hover:scale-110 shadow-lg"
              >
                <svg className="w-5 h-5 md:w-6 md:h-6 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              {/* Image */}
              <div className="relative h-[250px] md:h-[400px] overflow-hidden rounded-t-xl md:rounded-t-2xl">
                <img
                  src={selectedPortfolio.image}
                  alt={selectedPortfolio.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>

                {/* Category Badge */}
                <div className="absolute top-3 left-3 md:top-6 md:left-6">
                  <span className="inline-block px-3 md:px-4 py-1.5 md:py-2 text-xs md:text-sm bg-orange-500 text-white font-black rounded-lg shadow-lg">
                    {selectedPortfolio.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-4 md:p-8">
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-black text-gray-900 mb-4 md:mb-6">
                  {selectedPortfolio.title}
                </h2>

                <div className="grid grid-cols-2 gap-3 md:gap-6 mb-6 md:mb-8">
                  <div className="flex items-center gap-2 md:gap-3 p-3 md:p-4 bg-orange-50 rounded-lg md:rounded-xl">
                    <span className="text-2xl md:text-3xl">📏</span>
                    <div>
                      <p className="text-[10px] md:text-xs text-gray-600 font-semibold">시공 면적</p>
                      <p className="text-base md:text-xl font-black text-gray-900">{selectedPortfolio.area}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 md:gap-3 p-3 md:p-4 bg-orange-50 rounded-lg md:rounded-xl">
                    <span className="text-2xl md:text-3xl">⏱️</span>
                    <div>
                      <p className="text-[10px] md:text-xs text-gray-600 font-semibold">공사 기간</p>
                      <p className="text-base md:text-xl font-black text-gray-900">{selectedPortfolio.duration}</p>
                    </div>
                  </div>
                </div>

                {/* Project Details */}
                <div className="border-t border-gray-200 pt-4 md:pt-6">
                  <h3 className="text-lg md:text-xl font-black text-gray-900 mb-3 md:mb-4">프로젝트 상세</h3>
                  <div className="space-y-2 md:space-y-3 text-gray-700">
                    <p className="flex items-start gap-2 md:gap-3">
                      <span className="text-orange-500 font-black">•</span>
                      <span className="font-semibold text-sm md:text-base">안전한 철거 계획 수립 및 실행</span>
                    </p>
                    <p className="flex items-start gap-2 md:gap-3">
                      <span className="text-orange-500 font-black">•</span>
                      <span className="font-semibold text-sm md:text-base">전문 인력 투입으로 신속한 작업 완료</span>
                    </p>
                    <p className="flex items-start gap-2 md:gap-3">
                      <span className="text-orange-500 font-black">•</span>
                      <span className="font-semibold text-sm md:text-base">폐기물 적법 처리 및 현장 정리</span>
                    </p>
                    <p className="flex items-start gap-2 md:gap-3">
                      <span className="text-orange-500 font-black">•</span>
                      <span className="font-semibold text-sm md:text-base">고객 만족을 최우선으로 하는 서비스</span>
                    </p>
                  </div>
                </div>

                {/* CTA Button */}
                <div className="mt-6 md:mt-8 pt-4 md:pt-6 border-t border-gray-200">
                  <a
                    href="#contact"
                    onClick={() => setSelectedPortfolio(null)}
                    className="block w-full bg-orange-500 hover:bg-orange-600 text-white font-black px-6 md:px-8 py-3 md:py-4 text-base md:text-lg rounded-lg transition-all duration-200 hover:scale-105 shadow-xl shadow-orange-500/30 text-center"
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
