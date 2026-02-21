'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Mock data for live inquiries
const liveInquiries = [
  {
    id: 1,
    badge: '9분 전',
    category: '완파',
    type: '주택',
    location: '경북 충주시',
    date: '2026.02.12',
    image: '/reference-sidebar.jpg',
  },
  {
    id: 2,
    badge: '10분 전',
    category: '내부철거',
    type: '상가',
    location: '경북 성주군',
    date: '2026.02.11',
    image: '/closure-fund-hero.webp',
  },
  {
    id: 3,
    badge: '10분 전',
    category: '기타철거',
    type: '아파트',
    location: '강원특별자치도 춘천시',
    date: '2026.02.11',
    image: '/reference-2.webp',
  },
  {
    id: 4,
    badge: '10분 전',
    category: '원상복구 · 8평',
    type: '상가',
    location: '충남 홍성군',
    date: '2026.02.11',
    image: '/closure-bg.jpg',
  },
]

export default function LiveInquirySection() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const cards = sectionRef.current?.querySelectorAll('.live-card')
    if (!cards) return

    gsap.fromTo(
      cards,
      { y: 60, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
      }
    )
  }, [])

  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto" ref={sectionRef}>
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-7xl font-black text-gray-900 mb-6 leading-tight">
            실시간 <span className="text-blue-600">철거 접수 현황</span>
          </h2>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {liveInquiries.map((inquiry) => (
            <div
              key={inquiry.id}
              className="live-card group relative overflow-hidden bg-white rounded-xl border border-gray-200 hover:border-blue-500 transition-all duration-300 hover:shadow-xl"
            >
              {/* Time Badge */}
              <div className="absolute top-3 left-3 z-10">
                <span className="inline-block px-3 py-1 text-xs bg-blue-600 text-white font-bold rounded-md">
                  {inquiry.badge}
                </span>
              </div>

              {/* Image */}
              <div className="relative h-44 overflow-hidden">
                <img
                  src={inquiry.image}
                  alt={inquiry.type}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Content */}
              <div className="p-4 bg-gray-50">
                <div className="mb-2">
                  <span className="inline-block px-2 py-1 text-xs bg-white text-gray-700 font-bold rounded border border-gray-200">
                    {inquiry.category}
                  </span>
                </div>
                <h3 className="text-lg font-black text-gray-900 mb-2">{inquiry.type}</h3>
                <div className="space-y-1">
                  <p className="text-sm text-gray-600 font-medium">
                    {inquiry.location}
                  </p>
                  <p className="text-sm text-blue-600 font-bold">
                    {inquiry.date}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
