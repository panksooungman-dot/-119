'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { portfolios } from '@/state/company'

gsap.registerPlugin(ScrollTrigger)

const categories = ['전체', '건물 완전 철거', '인테리어 철거', '원상복구', '금속·스크랩 처리']

export default function PortfolioSection() {
  const [activeCategory, setActiveCategory] = useState('전체')
  const sectionRef = useRef<HTMLDivElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)

  const filtered = activeCategory === '전체'
    ? portfolios
    : portfolios.filter((p) => p.category === activeCategory)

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
    const cards = gridRef.current?.querySelectorAll('.portfolio-card')
    if (!cards) return
    gsap.fromTo(
      cards,
      { scale: 0.95, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.5, stagger: 0.07, ease: 'power2.out' }
    )
  }, [activeCategory])

  return (
    <section id="portfolio" className="py-24 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto" ref={sectionRef}>
        <div className="mb-12">
          <p className="title-anim text-orange-500 text-sm font-bold tracking-widest uppercase mb-3">시공사례</p>
          <h2 className="title-anim text-3xl md:text-5xl font-black text-gray-900 mb-6">
            완성된 프로젝트
          </h2>

          {/* Category filter */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 text-sm font-bold transition-all duration-200 ${
                  activeCategory === cat
                    ? 'bg-orange-500 text-white'
                    : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div ref={gridRef} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((item) => (
            <div key={item.id} className="portfolio-card group relative overflow-hidden bg-white">
              <div className="relative h-56 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gray-900/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="text-center text-white p-4">
                    <p className="text-xs font-bold tracking-wider text-orange-400 mb-2 uppercase">{item.category}</p>
                    <p className="text-lg font-black">{item.title}</p>
                    <div className="flex justify-center gap-6 mt-3 text-sm text-gray-300">
                      <span>면적 {item.area}</span>
                      <span>기간 {item.duration}</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="p-4">
                <span className="text-xs text-orange-500 font-bold">{item.category}</span>
                <h3 className="text-sm font-bold text-gray-900 mt-1">{item.title}</h3>
                <div className="flex gap-4 mt-2 text-xs text-gray-400">
                  <span>면적: {item.area}</span>
                  <span>기간: {item.duration}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
