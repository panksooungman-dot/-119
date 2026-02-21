'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Clock } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

// Mock data for live inquiries - muchon.kr 이미지 URL 사용
const liveInquiries = [
  {
    id: 1,
    badge: '1일 전',
    category: '완파',
    type: '주택',
    location: '전북특별자치도 임실군',
    date: '2026.02.20',
    image: 'https://muchon.s3.ap-northeast-2.amazonaws.com/demolition/images/1771483550970_%EC%9E%A5%EB%AF%B8%EC%84%A0-1.jpg',
  },
  {
    id: 2,
    badge: '1일 전',
    category: '완파',
    type: '주택',
    location: '강원특별자치도 횡성군',
    date: '2026.02.20',
    image: 'https://muchon.s3.ap-northeast-2.amazonaws.com/demolition/images/1771480744184_%EC%B5%9C%EC%A3%BC%EC%9D%80-6.jpg',
  },
  {
    id: 3,
    badge: '2일 전',
    category: '완파',
    type: '주택',
    location: '전남 구례군',
    date: '2026.02.19',
    image: 'https://muchon.s3.ap-northeast-2.amazonaws.com/demolition/images/1771483550970_%EC%9E%A5%EB%AF%B8%EC%84%A0-1.jpg',
  },
  {
    id: 4,
    badge: '2일 전',
    category: '기타',
    type: '축사',
    location: '충북 증평군',
    date: '2026.02.19',
    image: 'https://muchon.s3.ap-northeast-2.amazonaws.com/demolition/images/1771469109645_%EB%B0%95%EC%9D%80%EC%A3%BC.png',
  },
  {
    id: 5,
    badge: '2일 전',
    category: '부분철거',
    type: '주택',
    location: '경북 경주시',
    date: '2026.02.19',
    image: 'https://muchon.s3.ap-northeast-2.amazonaws.com/demolition/images/1771480744184_%EC%B5%9C%EC%A3%BC%EC%9D%80-6.jpg',
  },
  {
    id: 6,
    badge: '2일 전',
    category: '기타철거',
    type: '주택 내 창고',
    location: '세종특별자치시',
    date: '2026.02.19',
    image: 'https://muchon.s3.ap-northeast-2.amazonaws.com/demolition/images/1771464708509_%EC%98%A4%EC%84%9D%ED%98%95-2.jpg',
  },
  {
    id: 7,
    badge: '2일 전',
    category: '완파',
    type: '주택',
    location: '전남 함평군',
    date: '2026.02.19',
    image: 'https://muchon.s3.ap-northeast-2.amazonaws.com/demolition/images/1771463815515_%EA%B9%80%ED%98%84%ED%83%9C.png',
  },
  {
    id: 8,
    badge: '2일 전',
    category: '원상복구',
    type: '상가',
    location: '경북 문경시',
    date: '2026.02.19',
    image: 'https://muchon.s3.ap-northeast-2.amazonaws.com/demolition/images/1771469109645_%EB%B0%95%EC%9D%80%EC%A3%BC.png',
  },
  {
    id: 9,
    badge: '2일 전',
    category: '완파',
    type: '가건축물',
    location: '경북 경주시',
    date: '2026.02.19',
    image: 'https://muchon.s3.ap-northeast-2.amazonaws.com/demolition/images/1771464708509_%EC%98%A4%EC%84%9D%ED%98%95-2.jpg',
  },
  {
    id: 10,
    badge: '2일 전',
    category: '완파',
    type: '주택',
    location: '강원특별자치도 철원군',
    date: '2026.02.19',
    image: 'https://muchon.s3.ap-northeast-2.amazonaws.com/demolition/images/1771463815515_%EA%B9%80%ED%98%84%ED%83%9C.png',
  },
  {
    id: 11,
    badge: '2일 전',
    category: '완파',
    type: '빌라',
    location: '전북특별자치도 완주군',
    date: '2026.02.19',
    image: 'https://muchon.s3.ap-northeast-2.amazonaws.com/demolition/images/1771459025369_%EA%B9%80%EC%98%81%ED%99%94.jpg',
  },
  {
    id: 12,
    badge: '3일 전',
    category: '완파',
    type: '주택',
    location: '전북특별자치도 김제시',
    date: '2026.02.18',
    image: 'https://muchon.s3.ap-northeast-2.amazonaws.com/demolition/images/1771379168103_%EC%9B%90%EC%84%B1%EC%8B%9D-3.png',
  },
  {
    id: 13,
    badge: '3일 전',
    category: '완파',
    type: '주택',
    location: '대구 달성군',
    date: '2026.02.18',
    image: 'https://muchon.s3.ap-northeast-2.amazonaws.com/demolition/images/1771377839017_%EC%9D%B4%EC%9D%80%EC%9A%A9.jpg',
  },
  {
    id: 14,
    badge: '8일 전',
    category: '내부철거',
    type: '아파트',
    location: '강원특별자치도 태백시',
    date: '2026.02.13',
    image: 'https://muchon.s3.ap-northeast-2.amazonaws.com/demolition/images/1770950003430_%EA%B9%80%EB%AF%BC%EC%84%A0-4.jpg',
  },
  {
    id: 15,
    badge: '9일 전',
    category: '완파',
    type: '주택',
    location: '충북 충주시',
    date: '2026.02.12',
    image: 'https://muchon.s3.ap-northeast-2.amazonaws.com/demolition/images/1770859164328_%EA%B9%80%EC%A7%80%ED%98%9C-3.jpg',
  },
  {
    id: 16,
    badge: '10일 전',
    category: '내부철거',
    type: '상가',
    location: '경북 성주군',
    date: '2026.02.11',
    image: 'https://muchon.s3.ap-northeast-2.amazonaws.com/demolition/images/1770785112410_%EA%B9%80%EC%B1%84%EC%97%B0.png',
  },
  {
    id: 17,
    badge: '10일 전',
    category: '기타철거',
    type: '아파트',
    location: '강원특별자치도 춘천시',
    date: '2026.02.11',
    image: 'https://muchon.s3.ap-northeast-2.amazonaws.com/demolition/images/1771483550970_%EC%9E%A5%EB%AF%B8%EC%84%A0-1.jpg',
  },
  {
    id: 18,
    badge: '10일 전',
    category: '원상복구',
    type: '상가',
    location: '충남 홍성군',
    date: '2026.02.11',
    image: 'https://muchon.s3.ap-northeast-2.amazonaws.com/demolition/images/1770773370786_%EB%B0%95%EC%A7%84%EC%95%84-2.jpg',
  },
  {
    id: 19,
    badge: '10일 전',
    category: '부분철거',
    type: '아파트',
    location: '충북 청주시',
    date: '2026.02.11',
    image: 'https://muchon.s3.ap-northeast-2.amazonaws.com/demolition/images/1770773370786_%EB%B0%95%EC%A7%84%EC%95%84-2.jpg',
  },
  {
    id: 20,
    badge: '10일 전',
    category: '기타',
    type: '축사',
    location: '전남 나주시',
    date: '2026.02.11',
    image: 'https://muchon.s3.ap-northeast-2.amazonaws.com/demolition/images/1000012700-1770873000208.jpg',
  },
  {
    id: 21,
    badge: '11일 전',
    category: '완파',
    type: '주택 및 창고',
    location: '강원특별자치도 평창군',
    date: '2026.02.10',
    image: 'https://muchon.s3.ap-northeast-2.amazonaws.com/demolition/images/1770684975918_%EC%9E%A5%EB%AF%BC%EC%84%9D.jpg',
  },
  {
    id: 22,
    badge: '12일 전',
    category: '원상복구',
    type: '상업시설',
    location: '전남 광양시',
    date: '2026.02.09',
    image: 'https://muchon.s3.ap-northeast-2.amazonaws.com/demolition/images/1770617635275_%EA%B0%95%ED%98%81-4.jpg',
  },
  {
    id: 23,
    badge: '13일 전',
    category: '완파',
    type: '주택',
    location: '강원특별자치도 강릉시',
    date: '2026.02.08',
    image: 'https://muchon.s3.ap-northeast-2.amazonaws.com/demolition/images/1770525776120_%EA%B9%80%EB%B4%89%ED%95%9C.jpg',
  },
  {
    id: 24,
    badge: '13일 전',
    category: '내부철거',
    type: '아파트',
    location: '강원특별자치도 원주시',
    date: '2026.02.08',
    image: 'https://muchon.s3.ap-northeast-2.amazonaws.com/demolition/images/1771459025369_%EA%B9%80%EC%98%81%ED%99%94.jpg',
  },
  {
    id: 25,
    badge: '13일 전',
    category: '완파',
    type: '주택',
    location: '경북 문경시',
    date: '2026.02.08',
    image: 'https://muchon.s3.ap-northeast-2.amazonaws.com/demolition/images/1771377839017_%EC%9D%B4%EC%9D%80%EC%9A%A9.jpg',
  },
  {
    id: 26,
    badge: '13일 전',
    category: '완파',
    type: '주택',
    location: '충남 아산시',
    date: '2026.02.08',
    image: 'https://muchon.s3.ap-northeast-2.amazonaws.com/demolition/images/1770950003430_%EA%B9%80%EB%AF%BC%EC%84%A0-4.jpg',
  },
  {
    id: 27,
    badge: '15일 전',
    category: '완파',
    type: '양식장',
    location: '강원특별자치도 고성군',
    date: '2026.02.06',
    image: 'https://muchon.s3.ap-northeast-2.amazonaws.com/demolition/images/1770353009961_%ED%99%8D%EC%98%88%EC%9D%80-2.png',
  },
  {
    id: 28,
    badge: '15일 전',
    category: '완파',
    type: '주택 및 축사',
    location: '충남 청양군',
    date: '2026.02.06',
    image: 'https://muchon.s3.ap-northeast-2.amazonaws.com/demolition/images/1770341592773_%EA%B9%80%EC%8A%B9%EC%A3%BC.png',
  },
  {
    id: 29,
    badge: '15일 전',
    category: '기타',
    type: '조형물',
    location: '전남 완도군',
    date: '2026.02.06',
    image: 'https://muchon.s3.ap-northeast-2.amazonaws.com/demolition/images/1770341592773_%EA%B9%80%EC%8A%B9%EC%A3%BC.png',
  },
  {
    id: 30,
    badge: '16일 전',
    category: '완파',
    type: '주택',
    location: '전북특별자치도 남원시',
    date: '2026.02.05',
    image: 'https://muchon.s3.ap-northeast-2.amazonaws.com/demolition/images/5893-1770256005849.jpg',
  },
]

export default function LiveInquirySection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const animationRef = useRef<number | null>(null)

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

  // Auto scroll effect
  useEffect(() => {
    const scrollContainer = scrollRef.current
    if (!scrollContainer) return

    let scrollPosition = 0
    const scrollSpeed = 0.5 // pixels per frame

    const autoScroll = () => {
      scrollPosition += scrollSpeed

      // Reset scroll position when reaching end
      const maxScroll = scrollContainer.scrollWidth - scrollContainer.clientWidth
      if (scrollPosition >= maxScroll) {
        scrollPosition = 0
      }

      scrollContainer.scrollLeft = scrollPosition
      animationRef.current = requestAnimationFrame(autoScroll)
    }

    // Start auto scroll
    animationRef.current = requestAnimationFrame(autoScroll)

    // Pause on hover
    const handleMouseEnter = () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }

    const handleMouseLeave = () => {
      animationRef.current = requestAnimationFrame(autoScroll)
    }

    scrollContainer.addEventListener('mouseenter', handleMouseEnter)
    scrollContainer.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
      scrollContainer.removeEventListener('mouseenter', handleMouseEnter)
      scrollContainer.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [])

  const scroll = (direction: 'left' | 'right') => {
    if (!scrollRef.current) return
    const scrollAmount = 400
    scrollRef.current.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    })
  }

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

        {/* Scroll Container */}
        <div className="relative">
          {/* Scroll Buttons */}
          <button
            onClick={() => scroll('left')}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-20 bg-blue-500 hover:bg-blue-600 text-white w-12 h-12 rounded-full shadow-xl flex items-center justify-center transition-all duration-200 hover:scale-110 -ml-6"
            aria-label="Scroll left"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={() => scroll('right')}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-20 bg-blue-500 hover:bg-blue-600 text-white w-12 h-12 rounded-full shadow-xl flex items-center justify-center transition-all duration-200 hover:scale-110 -mr-6"
            aria-label="Scroll right"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Cards Scroll Container */}
          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto scrollbar-hide pb-4"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {/* Duplicate items for infinite scroll effect */}
            {[...liveInquiries, ...liveInquiries].map((inquiry, index) => (
              <div
                key={`${inquiry.id}-${index}`}
                className="live-card group relative flex-shrink-0 w-[280px] md:w-[320px] overflow-hidden bg-gray-800/50 rounded-2xl border-2 border-gray-700 hover:border-blue-500 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/20"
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
