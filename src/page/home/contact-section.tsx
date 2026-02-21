'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Phone, MapPin, Clock, MessageCircle } from 'lucide-react'
import { companyInfo } from '@/state/company'
import { useInquiry } from '@/state/inquiry'

gsap.registerPlugin(ScrollTrigger)

export default function ContactSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const create = useInquiry(s => s.actions.create)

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
        <div className="contact-anim grid md:grid-cols-3 gap-6 max-w-6xl mx-auto mb-20">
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

        {/* Quick Inquiry Form */}
        <div className="contact-anim max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-10 md:p-12 shadow-2xl">
            <div className="text-center mb-10">
              <h3 className="text-3xl md:text-4xl font-black text-white mb-4">
                온라인으로 <span className="text-orange-500">빠른 문의</span>
              </h3>
              <p className="text-gray-300 text-lg">
                간단한 정보만 남겨주시면 빠르게 연락드리겠습니다
              </p>
            </div>

            <form
              onSubmit={async (e) => {
                e.preventDefault()
                setIsSubmitting(true)

                const formData = new FormData(e.currentTarget)
                const selectedTypes: string[] = []
                formData.getAll('serviceType').forEach((type) => {
                  selectedTypes.push(type as string)
                })

                try {
                  await create({
                    name: formData.get('name') as string,
                    phone: formData.get('phone') as string,
                    serviceType: selectedTypes.join(', ') || '미선택',
                    address: formData.get('address') as string || '',
                    detail: formData.get('detail') as string || '',
                  })

                  alert('문의가 접수되었습니다. 빠른 시간 내에 연락드리겠습니다.')
                  e.currentTarget.reset()
                } catch (error) {
                  console.error('Failed to submit inquiry:', error)
                  alert('문의 접수에 실패했습니다. 다시 시도해주세요.')
                } finally {
                  setIsSubmitting(false)
                }
              }}
              className="space-y-6"
            >
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-white text-sm font-bold mb-3">
                    이름 <span className="text-orange-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="성함을 입력해주세요"
                    className="w-full bg-white/10 border-2 border-white/20 text-white placeholder-gray-400 px-5 py-4 rounded-lg text-base focus:outline-none focus:border-orange-500 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-white text-sm font-bold mb-3">
                    연락처 <span className="text-orange-500">*</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    placeholder="010-0000-0000"
                    className="w-full bg-white/10 border-2 border-white/20 text-white placeholder-gray-400 px-5 py-4 rounded-lg text-base focus:outline-none focus:border-orange-500 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-white text-sm font-bold mb-3">
                  철거 종류
                </label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {['건물 완전 철거', '인테리어 철거', '부분 철거', '금속·스크랩', '원상복구', '폐기물 처리'].map((type) => (
                    <label key={type} className="relative">
                      <input
                        type="checkbox"
                        name="serviceType"
                        value={type}
                        className="peer sr-only"
                      />
                      <div className="cursor-pointer bg-white/10 border-2 border-white/20 text-white px-4 py-3 rounded-lg text-sm font-bold text-center transition-all hover:bg-white/20 peer-checked:bg-orange-500 peer-checked:border-orange-500">
                        {type}
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-white text-sm font-bold mb-3">
                  현장 주소
                </label>
                <input
                  type="text"
                  name="address"
                  placeholder="현장 주소를 입력해주세요"
                  className="w-full bg-white/10 border-2 border-white/20 text-white placeholder-gray-400 px-5 py-4 rounded-lg text-base focus:outline-none focus:border-orange-500 transition-colors"
                />
              </div>

              <div>
                <label className="block text-white text-sm font-bold mb-3">
                  상세 내용
                </label>
                <textarea
                  name="detail"
                  rows={5}
                  placeholder="작업 내용을 간단히 알려주세요"
                  className="w-full bg-white/10 border-2 border-white/20 text-white placeholder-gray-400 px-5 py-4 rounded-lg text-base focus:outline-none focus:border-orange-500 transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-orange-500 hover:bg-orange-600 text-white font-black py-5 text-xl rounded-lg transition-all duration-200 hover:scale-105 shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? '접수 중...' : '무료 견적 신청하기'}
              </button>

              <p className="text-gray-400 text-sm text-center">
                ✓ 개인정보는 견적 상담 목적으로만 사용되며 안전하게 보호됩니다
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
