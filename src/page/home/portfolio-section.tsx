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

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
          {filtered.slice(0, 20).map((item) => (
            <div
              key={item.id}
              className="portfolio-card group relative overflow-hidden bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 border-2 border-gray-100 hover:border-orange-200"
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
      </div>
    </section>
  )
}
