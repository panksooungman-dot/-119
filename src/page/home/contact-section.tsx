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
    <section id="contact" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto" ref={sectionRef}>
        <div className="text-center mb-14">
          <p className="contact-anim text-orange-500 text-sm font-bold tracking-widest uppercase mb-3">문의하기</p>
          <h2 className="contact-anim text-3xl md:text-5xl font-black text-gray-900 mb-4">
            지금 바로 문의하세요
          </h2>
          <p className="contact-anim text-gray-500 text-base max-w-xl mx-auto">
            현장 방문 견적은 무료입니다. 부담 없이 연락주세요.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Contact Info */}
          <div className="contact-anim space-y-4">
            <div className="bg-orange-500 p-8 text-white">
              <h3 className="text-xl font-black mb-6">연락처 정보</h3>
              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <Phone size={20} className="flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-bold text-orange-200 mb-1">전화 문의</p>
                    <p className="text-xl font-black">{companyInfo.phone}</p>
                    <p className="text-xs text-orange-200 mt-1">전화 연결 즉시 상담 가능</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <MapPin size={20} className="flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-bold text-orange-200 mb-1">주소</p>
                    <p className="font-bold leading-relaxed">{companyInfo.address}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Clock size={20} className="flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-bold text-orange-200 mb-1">운영시간</p>
                    <p className="font-bold">{companyInfo.businessHours}</p>
                    <p className="text-xs text-orange-200 mt-1">긴급 철거는 24시간 대응</p>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="grid grid-cols-2 gap-3">
              <a
                href={`tel:${companyInfo.phone}`}
                className="flex flex-col items-center justify-center gap-2 bg-gray-900 text-white py-5 font-bold hover:bg-gray-800 transition-colors"
              >
                <Phone size={22} />
                <span className="text-sm">전화 문의</span>
              </a>
              <a
                href="https://open.kakao.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center justify-center gap-2 bg-yellow-400 text-gray-900 py-5 font-bold hover:bg-yellow-500 transition-colors"
              >
                <MessageCircle size={22} />
                <span className="text-sm">카카오톡 문의</span>
              </a>
            </div>
          </div>

          {/* Quick Inquiry Form */}
          <div className="contact-anim bg-gray-50 p-8">
            <h3 className="text-xl font-black text-gray-900 mb-6">빠른 견적 문의</h3>
            <form
              onSubmit={(e) => {
                e.preventDefault()
                alert('문의가 접수되었습니다. 빠른 시간 내에 연락드리겠습니다.')
              }}
              className="space-y-4"
            >
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">이름 *</label>
                <input
                  type="text"
                  required
                  placeholder="성함을 입력해주세요"
                  className="w-full border border-gray-200 bg-white px-4 py-3 text-sm focus:outline-none focus:border-orange-500 transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">연락처 *</label>
                <input
                  type="tel"
                  required
                  placeholder="010-0000-0000"
                  className="w-full border border-gray-200 bg-white px-4 py-3 text-sm focus:outline-none focus:border-orange-500 transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">철거 종류</label>
                <select className="w-full border border-gray-200 bg-white px-4 py-3 text-sm focus:outline-none focus:border-orange-500 transition-colors appearance-none">
                  <option value="">선택해주세요</option>
                  <option>건물 완전 철거</option>
                  <option>인테리어 철거</option>
                  <option>부분 철거</option>
                  <option>금속·스크랩 처리</option>
                  <option>원상복구</option>
                  <option>폐기물 처리</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">현장 위치 및 상세 내용</label>
                <textarea
                  rows={4}
                  placeholder="현장 주소와 작업 내용을 간략히 알려주세요"
                  className="w-full border border-gray-200 bg-white px-4 py-3 text-sm focus:outline-none focus:border-orange-500 transition-colors resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 text-base transition-colors"
              >
                무료 견적 신청하기
              </button>
              <p className="text-xs text-gray-400 text-center">
                * 개인정보는 견적 상담 목적으로만 사용됩니다
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
