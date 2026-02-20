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
        <div className="mb-12">
          <p className="title-anim text-orange-500 text-sm font-bold tracking-widest uppercase mb-3">PORTFOLIO</p>
          <h2 className="title-anim text-3xl md:text-5xl font-black text-gray-900 mb-4">
            3,800건 이상의 신뢰,
            <br />
            <span className="text-orange-500">실제 시공 현장</span>을 확인하세요
          </h2>
          <p className="text-gray-600 text-base md:text-lg">
            20년간 축적된 노하우와 전문성으로 완성한 프로젝트를 만나보세요
          </p>

          {/* Category filter */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3 md:gap-4">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-4 md:py-5 text-base md:text-lg font-bold transition-all duration-300 rounded-lg whitespace-nowrap ${
                  activeCategory === cat
                    ? 'bg-orange-500 text-white shadow-lg scale-105'
                    : 'bg-gray-900 text-white hover:bg-gray-800 shadow-md'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="relative">
          {/* Left Arrow */}
          {canScrollLeft && filtered.length > 3 && (
            <button
              onClick={() => scrollTo('left')}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white/90 hover:bg-white shadow-lg rounded-full p-3 transition-all duration-200 hover:scale-110"
              aria-label="이전"
            >
              <ChevronLeft size={24} className="text-gray-900" />
            </button>
          )}

          {/* Right Arrow */}
          {canScrollRight && filtered.length > 3 && (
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
            {filtered.map((item) => (
              <div
                key={item.id}
                className="portfolio-card group relative overflow-hidden bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 flex-shrink-0 w-[350px] snap-center"
              >
                <div className="relative h-[240px] overflow-hidden rounded-t-2xl">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                    <div className="text-white">
                      <p className="text-xs font-bold tracking-wider text-orange-400 mb-2 uppercase">{item.category}</p>
                      <p className="text-xl font-black mb-2">{item.title}</p>
                      <div className="flex gap-4 text-sm text-gray-300">
                        <span>면적 {item.area}</span>
                        <span>기간 {item.duration}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-5">
                  <span className="inline-block px-3 py-1 text-xs bg-orange-100 text-orange-600 font-bold rounded-full">{item.category}</span>
                  <h3 className="text-lg font-black text-gray-900 mt-3 mb-2">{item.title}</h3>
                  <div className="flex gap-4 text-xs text-gray-500">
                    <span>📏 {item.area}</span>
                    <span>⏱️ {item.duration}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator dots */}
        {filtered.length > 3 && (
          <div className="flex justify-center gap-2 mt-6">
            {filtered.slice(0, Math.min(filtered.length, 10)).map((_, index) => (
              <div
                key={index}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === activeIndex ? 'w-8 bg-orange-500' : 'w-2 bg-gray-300'
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
