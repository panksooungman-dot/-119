'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Phone, MapPin, Clock, MessageCircle } from 'lucide-react'
import { companyInfo } from '@/state/company'

gsap.registerPlugin(ScrollTrigger)

export default function ContactSection() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const els = sectionRef.current?.querySelectorAll('.contact-anim')
    if (!els) return

    gsap.fromTo(
      els,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
      }
    )
  }, [])

  return (
    <section id="contact" className="py-24 px-6 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto" ref={sectionRef}>
        <div className="text-center mb-20">
          <p className="contact-anim text-orange-500 text-sm font-bold tracking-widest uppercase mb-4">CONTACT US</p>
          <h2 className="contact-anim text-5xl md:text-7xl font-black text-gray-900 mb-6 leading-tight">
            <span className="text-orange-500">무료 견적</span> 받아보세요
          </h2>
          <p className="contact-anim text-gray-600 text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed">
            전화 한 통이면 끝! 지금 바로 상담받으세요
          </p>
        </div>

        {/* Main CTA Buttons - Featured */}
        <div className="contact-anim grid md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-20">
          <a
            href={`tel:${companyInfo.phone}`}
            className="group relative bg-orange-500 hover:bg-orange-600 text-white p-10 rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-105 overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -mr-20 -mt-20 group-hover:scale-150 transition-transform duration-500" />
            <div className="relative z-10">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                  <Phone size={32} className="text-white" />
                </div>
                <div className="text-left">
                  <p className="text-sm font-bold text-orange-100 mb-1">지금 바로 전화</p>
                  <p className="text-3xl font-black">{companyInfo.phone}</p>
                </div>
              </div>
              <p className="text-base text-orange-100">즉시 상담 가능 · 연중무휴</p>
            </div>
          </a>

          <a
            href="https://open.kakao.com"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative bg-yellow-400 hover:bg-yellow-500 text-gray-900 p-10 rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-105 overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-40 h-40 bg-black/5 rounded-full -mr-20 -mt-20 group-hover:scale-150 transition-transform duration-500" />
            <div className="relative z-10">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 bg-black/10 rounded-full flex items-center justify-center">
                  <MessageCircle size={32} className="text-gray-900" />
                </div>
                <div className="text-left">
                  <p className="text-sm font-bold text-gray-700 mb-1">카카오톡으로</p>
                  <p className="text-3xl font-black">간편 상담</p>
                </div>
              </div>
              <p className="text-base text-gray-700">24시간 메시지 접수</p>
            </div>
          </a>
        </div>

        {/* Contact Info Cards */}
        <div className="contact-anim grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          <div className="bg-white p-8 rounded-xl shadow-lg border-2 border-gray-100 hover:border-orange-200 transition-colors">
            <div className="w-14 h-14 bg-orange-100 rounded-full flex items-center justify-center mb-6">
              <Phone size={28} className="text-orange-500" />
            </div>
            <h3 className="text-sm font-bold text-orange-500 mb-2">전화번호</h3>
            <p className="text-2xl font-black text-gray-900 mb-2">{companyInfo.phone}</p>
            <p className="text-sm text-gray-600">평일 09:00 - 18:00</p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-lg border-2 border-gray-100 hover:border-orange-200 transition-colors">
            <div className="w-14 h-14 bg-orange-100 rounded-full flex items-center justify-center mb-6">
              <MapPin size={28} className="text-orange-500" />
            </div>
            <h3 className="text-sm font-bold text-orange-500 mb-2">사업장 주소</h3>
            <p className="text-base font-bold text-gray-900 leading-relaxed">{companyInfo.address}</p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-lg border-2 border-gray-100 hover:border-orange-200 transition-colors">
            <div className="w-14 h-14 bg-orange-100 rounded-full flex items-center justify-center mb-6">
              <Clock size={28} className="text-orange-500" />
            </div>
            <h3 className="text-sm font-bold text-orange-500 mb-2">운영시간</h3>
            <p className="text-base font-bold text-gray-900 mb-2">{companyInfo.businessHours}</p>
            <p className="text-sm text-gray-600">긴급 철거 24시간 대응</p>
          </div>
        </div>
      </div>
    </section>
  )
}
