'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Clock } from 'lucide-react'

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
    image: 'https://muchon.s3.ap-northeast-2.amazonaws.com/demolition/images/songpa-building-demolition-90py-complete-removal-1771484190856.jpg',
  },
  {
    id: 2,
    badge: '10분 전',
    category: '내부철거',
    type: '상가',
    location: '경북 성주군',
    date: '2026.02.11',
    image: 'https://muchon.s3.ap-northeast-2.amazonaws.com/demolition/images/songpa-building-demolition-90py-complete-removal-1771484190856.jpg',
  },
  {
    id: 3,
    badge: '10분 전',
    category: '기타철거',
    type: '아파트',
    location: '강원특별자치도 춘천시',
    date: '2026.02.11',
    image: 'https://muchon.s3.ap-northeast-2.amazonaws.com/demolition/images/songpa-building-demolition-90py-complete-removal-1771484190856.jpg',
  },
  {
    id: 4,
    badge: '10분 전',
    category: '원상복구 · 8평',
    type: '상가',
    location: '충남 홍성군',
    date: '2026.02.11',
    image: 'https://muchon.s3.ap-northeast-2.amazonaws.com/demolition/images/songpa-building-demolition-90py-complete-removal-1771484190856.jpg',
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
    <section className="py-24 px-6 bg-gradient-to-b from-gray-900 to-black">
      <div className="max-w-7xl mx-auto" ref={sectionRef}>
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-3 mb-6 px-6 py-3 bg-blue-500/20 rounded-full border-2 border-blue-400">
            <Clock className="text-blue-400" size={20} />
            <p className="text-blue-400 text-sm font-bold tracking-wider uppercase">
              LIVE UPDATE
            </p>
          </div>
          <h2 className="text-5xl md:text-7xl font-black text-white mb-6 leading-tight">
            실시간 <span className="text-blue-400">철거 접수 현황</span>
          </h2>
          <p className="text-gray-400 text-xl md:text-2xl font-semibold">
            지금 이 순간에도 진행되는 철거 프로젝트
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {liveInquiries.map((inquiry) => (
            <div
              key={inquiry.id}
              className="live-card group relative overflow-hidden bg-gray-800/50 rounded-2xl border-2 border-gray-700 hover:border-blue-500 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/20"
            >
              {/* Time Badge */}
              <div className="absolute top-4 left-4 z-10">
                <span className="inline-block px-3 py-1.5 text-xs bg-blue-500 text-white font-black rounded-lg shadow-lg">
                  {inquiry.badge}
                </span>
              </div>

              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={inquiry.image}
                  alt={inquiry.type}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent"></div>
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="mb-3">
                  <span className="inline-block px-3 py-1 text-xs bg-gray-700 text-gray-300 font-bold rounded-full">
                    {inquiry.category}
                  </span>
                </div>
                <h3 className="text-xl font-black text-white mb-3">{inquiry.type}</h3>
                <div className="space-y-2">
                  <p className="text-sm text-gray-400 font-semibold">
                    📍 {inquiry.location}
                  </p>
                  <p className="text-sm text-blue-400 font-bold">
                    {inquiry.date}
                  </p>
                </div>
              </div>

              {/* Hover Effect */}
              <div className="absolute inset-0 bg-gradient-to-t from-blue-600/20 via-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <p className="text-gray-400 text-base mb-6">
            매일 <span className="text-blue-400 font-black">50+</span> 건의 새로운 철거 문의가 접수되고 있습니다
          </p>
          <a
            href="#contact"
            className="inline-block bg-blue-500 hover:bg-blue-600 text-white font-black px-8 py-4 text-lg rounded-lg transition-all duration-200 hover:scale-105 shadow-xl shadow-blue-500/30"
          >
            지금 바로 무료 견적 받기
          </a>
        </div>
      </div>
    </section>
  )
}
