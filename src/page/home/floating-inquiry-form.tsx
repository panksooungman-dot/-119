'use client'

import { useState, useEffect } from 'react'
import { X, ChevronUp, Phone, MessageCircle } from 'lucide-react'

export default function FloatingInquiryForm() {
  const [isOpen, setIsOpen] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    // Show button after page loads
    const timer = setTimeout(() => {
      setIsVisible(true)
    }, 1000)
    return () => clearTimeout(timer)
  }, [])

  if (!isVisible) return null

  return (
    <>
      {/* Floating Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-8 right-8 z-[9999] bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-black px-6 py-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 flex items-center gap-3 animate-bounce"
        >
          <MessageCircle size={24} />
          <span className="text-base md:text-lg">빠른 견적 문의</span>
        </button>
      )}

      {/* Floating Form */}
      {isOpen && (
        <div className="fixed bottom-0 right-0 md:bottom-8 md:right-8 z-[9999] w-full md:w-[450px] shadow-2xl">
          {isMinimized ? (
            // Minimized Bar
            <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-6 py-4 rounded-t-2xl md:rounded-2xl flex items-center justify-between cursor-pointer hover:from-orange-600 hover:to-orange-700 transition-all"
                 onClick={() => setIsMinimized(false)}>
              <div className="flex items-center gap-3">
                <MessageCircle size={24} />
                <span className="font-black text-lg">빠른 견적 문의</span>
              </div>
              <div className="flex items-center gap-2">
                <ChevronUp size={24} />
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    setIsOpen(false)
                  }}
                  className="hover:bg-white/20 rounded-full p-1 transition-colors"
                >
                  <X size={20} />
                </button>
              </div>
            </div>
          ) : (
            // Full Form
            <div className="bg-white rounded-t-2xl md:rounded-2xl overflow-hidden">
              {/* Header */}
              <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <MessageCircle size={24} />
                  <h3 className="font-black text-lg">빠른 견적 문의</h3>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setIsMinimized(true)}
                    className="hover:bg-white/20 rounded-full p-1 transition-colors"
                  >
                    <ChevronUp size={20} />
                  </button>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="hover:bg-white/20 rounded-full p-1 transition-colors"
                  >
                    <X size={20} />
                  </button>
                </div>
              </div>

              {/* Form Content */}
              <div className="p-6 max-h-[70vh] overflow-y-auto">
                <p className="text-gray-600 text-sm mb-6 text-center">
                  간단한 정보만 남겨주시면<br />빠르게 연락드리겠습니다
                </p>

                <form
                  onSubmit={async (e) => {
                    e.preventDefault()
                    setIsSubmitting(true)

                    const formData = new FormData(e.currentTarget)
                    const data = {
                      name: formData.get('name') as string,
                      phone: formData.get('phone') as string,
                      serviceType: formData.get('serviceType') as string,
                      detail: formData.get('detail') as string,
                    }

                    try {
                      const response = await fetch('/api/inquiries', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(data),
                      })

                      if (response.ok) {
                        alert('문의가 접수되었습니다. 빠른 시간 내에 연락드리겠습니다.')
                        setIsOpen(false)
                      } else {
                        alert('문의 접수에 실패했습니다. 다시 시도해주세요.')
                      }
                    } catch (error) {
                      console.error('Failed to submit inquiry:', error)
                      alert('문의 접수에 실패했습니다. 다시 시도해주세요.')
                    } finally {
                      setIsSubmitting(false)
                    }
                  }}
                  className="space-y-4"
                >
                  <div>
                    <label className="block text-gray-900 text-sm font-bold mb-2">
                      이름 <span className="text-orange-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="성함을 입력해주세요"
                      className="w-full border-2 border-gray-200 px-4 py-3 rounded-lg text-sm focus:outline-none focus:border-orange-500 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-900 text-sm font-bold mb-2">
                      연락처 <span className="text-orange-500">*</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      placeholder="010-0000-0000"
                      className="w-full border-2 border-gray-200 px-4 py-3 rounded-lg text-sm focus:outline-none focus:border-orange-500 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-900 text-sm font-bold mb-2">
                      철거 종류
                    </label>
                    <select
                      name="serviceType"
                      className="w-full border-2 border-gray-200 px-4 py-3 rounded-lg text-sm focus:outline-none focus:border-orange-500 transition-colors"
                    >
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
                    <label className="block text-gray-900 text-sm font-bold mb-2">
                      상세 내용
                    </label>
                    <textarea
                      name="detail"
                      rows={3}
                      placeholder="현장 위치와 작업 내용을 간단히 알려주세요"
                      className="w-full border-2 border-gray-200 px-4 py-3 rounded-lg text-sm focus:outline-none focus:border-orange-500 transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-orange-500 hover:bg-orange-600 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-black py-4 text-base rounded-lg transition-all duration-200 hover:scale-105 shadow-lg"
                  >
                    {isSubmitting ? '제출 중...' : '무료 견적 신청하기'}
                  </button>

                  <p className="text-gray-400 text-xs text-center">
                    ✓ 개인정보는 견적 상담 목적으로만 사용됩니다
                  </p>
                </form>

                {/* Quick Contact */}
                <div className="mt-6 pt-6 border-t-2 border-gray-100">
                  <p className="text-gray-600 text-xs font-bold mb-3 text-center">
                    또는 바로 연락하기
                  </p>
                  <div className="grid grid-cols-2 gap-3">
                    <a
                      href="tel:010-9820-1587"
                      className="flex flex-col items-center justify-center gap-2 bg-gray-900 text-white py-3 rounded-lg font-bold hover:bg-gray-800 transition-colors"
                    >
                      <Phone size={20} />
                      <span className="text-xs">전화 문의</span>
                    </a>
                    <a
                      href="https://open.kakao.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex flex-col items-center justify-center gap-2 bg-yellow-400 text-gray-900 py-3 rounded-lg font-bold hover:bg-yellow-500 transition-colors"
                    >
                      <MessageCircle size={20} />
                      <span className="text-xs">카카오톡</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </>
  )
}
