'use client'

import { useState, useRef, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { gsap } from 'gsap'
import Link from 'next/link'
import {
  Phone,
  CheckCircle2,
  ChevronRight,
  Building2,
  Wrench,
  Layers,
  Recycle,
  RotateCcw,
  Trash2,
  Star,
  ArrowLeft,
  MessageCircle,
  Home,
} from 'lucide-react'
import { companyInfo, stats } from '@/state/company'
import { useInquiry } from '@/state/inquiry'

const serviceTypes = [
  { id: 'full', label: '건물 완전 철거', icon: Building2, desc: '건물 전체 해체 및 철거' },
  { id: 'interior', label: '인테리어 철거', desc: '내부 인테리어 전체 철거', icon: Wrench },
  { id: 'partial', label: '부분 철거', desc: '특정 구조물·공간 부분 철거', icon: Layers },
  { id: 'metal', label: '금속·스크랩 처리', desc: '철재·금속류 수거 및 정산', icon: Recycle },
  { id: 'restore', label: '원상복구', desc: '임대차 종료 후 원상복구', icon: RotateCcw },
  { id: 'waste', label: '폐기물 처리', desc: '건설폐기물 수거·처리', icon: Trash2 },
]

const reviews = [
  { name: '김사장님', location: '인천 남동구', text: '연락하고 당일에 바로 현장 방문해주셔서 너무 좋았어요. 비용도 합리적이고 깔끔하게 처리해주셨습니다.', stars: 5 },
  { name: '이대표님', location: '경기 부천시', text: '철거 후 스크랩 정산까지 해주셔서 실제로 비용이 많이 절감됐어요. 다음에도 꼭 연락드릴게요.', stars: 5 },
  { name: '박원장님', location: '인천 미추홀구', text: '폐업 정리 전체를 맡겼는데 정말 꼼꼼하게 처리해주셨어요. 직원분들도 친절하셔서 감사했습니다.', stars: 5 },
  { name: '최점장님', location: '경기 수원시', text: '오래된 건물 완전 철거였는데 안전하게 작업해주셔서 안심이 됐습니다. 일정도 딱 맞게 마무리해주셨어요.', stars: 5 },
  { name: '정관장님', location: '인천 서구', text: '인테리어 철거 후 원상복구까지 한 번에 해결했어요. 보증금 전액 돌려받았습니다. 강력 추천합니다!', stars: 5 },
  { name: '윤사장님', location: '경기 안양시', text: '금속 스크랩 정산 덕분에 철거 비용이 거의 안 들었어요. 이런 업체가 있다는 게 신기할 정도입니다.', stars: 5 },
  { name: '강대표님', location: '인천 계양구', text: '급하게 연락했는데 다음 날 바로 작업 시작해주셨어요. 빠른 대응과 깔끔한 마무리에 매우 만족합니다.', stars: 5 },
  { name: '오원장님', location: '경기 광명시', text: '폐업지원금 신청 안내까지 해주셔서 정말 도움이 많이 됐어요. 복잡한 절차를 대신 해결해 주셔서 감사해요.', stars: 5 },
  { name: '신점주님', location: '인천 부평구', text: '카페 철거였는데 하루 만에 깔끔하게 끝내주셨어요. 이웃 상가에도 피해 없이 조용히 작업해주셔서 좋았습니다.', stars: 5 },
]

export default function ApplicationPage() {
  const router = useRouter()
  const createInquiry = useInquiry((s) => s.actions.create)
  const [step, setStep] = useState(1)
  const [serviceType, setServiceType] = useState('')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [detail, setDetail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const heroRef = useRef<HTMLDivElement>(null)
  const formRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (heroRef.current) {
      gsap.fromTo(
        heroRef.current.querySelectorAll('.hero-anim'),
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, stagger: 0.12, ease: 'power3.out' }
      )
    }
  }, [])

  useEffect(() => {
    if (formRef.current) {
      gsap.fromTo(
        formRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.4, ease: 'power2.out' }
      )
    }
  }, [step])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    await createInquiry({ serviceType, name, phone, address, detail })
    setSubmitted(true)
    gsap.fromTo(
      '.success-anim',
      { scale: 0.9, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.5, ease: 'back.out(1.7)' }
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Top Nav */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-gray-900/95 backdrop-blur-sm border-b border-white/10">
        <div className="max-w-3xl mx-auto px-4 h-14 flex items-center justify-between">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 text-gray-400 hover:text-white text-sm transition-colors font-bold"
          >
            <ArrowLeft size={16} />
            뒤로가기
          </button>
          <Link
            href="/"
            className="flex items-center gap-2 text-gray-400 hover:text-white text-sm transition-colors font-bold"
          >
            <Home size={16} />
            홈으로
          </Link>
        </div>
      </div>

      {/* Hero */}
      <section className="bg-gray-900 pt-24 pb-16 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-600/20 to-transparent" />
        <div className="max-w-3xl mx-auto text-center relative" ref={heroRef}>
          <p className="hero-anim text-orange-400 text-sm font-bold tracking-widest uppercase mb-3">무료 견적 신청</p>
          <h1 className="hero-anim text-3xl md:text-5xl font-black text-white mb-4 leading-tight">
            3초만에 견적문의<br />
            <span className="text-orange-400">지금 바로 신청하세요</span>
          </h1>
          <p className="hero-anim text-gray-400 text-base leading-relaxed mb-8">
            현장 방문 견적은 100% 무료입니다.<br />
            신청 후 빠른 시간 내에 전문 상담사가 연락드립니다.
          </p>

          {/* Stats */}
          <div className="hero-anim grid grid-cols-3 gap-4 max-w-lg mx-auto">
            {stats.slice(0, 3).map((s) => (
              <div key={s.label} className="bg-white/5 border border-white/10 rounded-2xl py-3 px-2">
                <p className="text-orange-400 font-black text-xl">{s.value}</p>
                <p className="text-gray-400 text-xs mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-12 px-6">
        <div className="max-w-2xl mx-auto">

          {/* Step Indicator */}
          {!submitted && (
            <div className="flex items-center justify-center gap-3 mb-10">
              {[1, 2, 3].map((s) => (
                <div key={s} className="flex items-center gap-3">
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-black transition-all ${
                    step > s ? 'bg-orange-500 text-white' :
                    step === s ? 'bg-orange-500 text-white shadow-lg shadow-orange-200' :
                    'bg-gray-200 text-gray-400'
                  }`}>
                    {step > s ? <CheckCircle2 size={16} /> : s}
                  </div>
                  <span className={`text-xs font-bold hidden sm:block ${step === s ? 'text-gray-900' : 'text-gray-400'}`}>
                    {s === 1 ? '서비스 선택' : s === 2 ? '정보 입력' : '최종 확인'}
                  </span>
                  {s < 3 && <ChevronRight size={14} className="text-gray-300" />}
                </div>
              ))}
            </div>
          )}

          {/* Form Card */}
          <div ref={formRef} className="bg-white rounded-3xl shadow-xl shadow-gray-200/60 overflow-hidden">
            {submitted ? (
              /* 완료 화면 */
              <div className="success-anim p-10 text-center">
                <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 size={40} className="text-orange-500" />
                </div>
                <h2 className="text-2xl font-black text-gray-900 mb-3">신청이 완료되었습니다!</h2>
                <p className="text-gray-500 leading-relaxed mb-2">
                  빠른 시간 내에 전문 상담사가<br />
                  <span className="font-bold text-gray-900">{phone}</span> 으로 연락드리겠습니다.
                </p>
                <p className="text-sm text-gray-400 mb-8">평일 09:00~18:00 / 긴급 시 24시간 대응</p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <a
                    href={`tel:${companyInfo.phone}`}
                    className="inline-flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold px-8 py-4 rounded-full transition-all hover:scale-105"
                  >
                    <Phone size={16} /> {companyInfo.phone} 바로 전화
                  </a>
                  <Link
                    href="/"
                    className="inline-flex items-center justify-center gap-2 border-2 border-gray-200 text-gray-700 hover:border-gray-400 font-bold px-8 py-4 rounded-full transition-all"
                  >
                    홈으로 돌아가기
                  </Link>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>

                {/* Step 1: 서비스 선택 */}
                {step === 1 && (
                  <div className="p-8">
                    <h2 className="text-xl font-black text-gray-900 mb-2">어떤 서비스가 필요하신가요?</h2>
                    <p className="text-gray-500 text-sm mb-7">해당하는 서비스를 선택해주세요 (복수 선택 가능)</p>
                    <div className="grid grid-cols-2 gap-3">
                      {serviceTypes.map((s) => {
                        const Icon = s.icon
                        const selected = serviceType === s.id
                        return (
                          <button
                            key={s.id}
                            type="button"
                            onClick={() => setServiceType(s.id)}
                            className={`flex items-start gap-3 p-4 rounded-2xl border-2 text-left transition-all ${
                              selected
                                ? 'border-orange-500 bg-orange-50'
                                : 'border-gray-100 bg-gray-50 hover:border-gray-300'
                            }`}
                          >
                            <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${selected ? 'bg-orange-500 text-white' : 'bg-white text-gray-400'}`}>
                              <Icon size={18} />
                            </div>
                            <div>
                              <p className={`text-sm font-bold ${selected ? 'text-orange-600' : 'text-gray-800'}`}>{s.label}</p>
                              <p className="text-xs text-gray-400 mt-0.5 leading-snug">{s.desc}</p>
                            </div>
                          </button>
                        )
                      })}
                    </div>
                    <div className="mt-6 pt-6 border-t border-gray-100">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        disabled={!serviceType}
                        className="w-full bg-orange-500 hover:bg-orange-600 disabled:bg-gray-200 disabled:text-gray-400 text-white font-bold py-4 rounded-2xl text-base transition-all hover:scale-[1.02] disabled:hover:scale-100"
                      >
                        다음 단계 →
                      </button>
                      {!serviceType && <p className="text-xs text-center text-gray-400 mt-2">서비스를 선택해야 다음 단계로 이동합니다</p>}
                    </div>
                  </div>
                )}

                {/* Step 2: 정보 입력 */}
                {step === 2 && (
                  <div className="p-8">
                    <h2 className="text-xl font-black text-gray-900 mb-2">연락처 정보를 입력해주세요</h2>
                    <p className="text-gray-500 text-sm mb-7">견적 상담을 위해 필요한 정보입니다</p>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1.5">이름 <span className="text-orange-500">*</span></label>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="성함을 입력해주세요"
                          className="w-full border-2 border-gray-100 bg-gray-50 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-orange-400 transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1.5">연락처 <span className="text-orange-500">*</span></label>
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="010-0000-0000"
                          className="w-full border-2 border-gray-100 bg-gray-50 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-orange-400 transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1.5">현장 주소</label>
                        <input
                          type="text"
                          value={address}
                          onChange={(e) => setAddress(e.target.value)}
                          placeholder="현장 주소를 입력해주세요"
                          className="w-full border-2 border-gray-100 bg-gray-50 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-orange-400 transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1.5">상세 내용</label>
                        <textarea
                          rows={3}
                          value={detail}
                          onChange={(e) => setDetail(e.target.value)}
                          placeholder="작업 규모, 건물 면적, 철거 시기 등 참고사항을 자유롭게 작성해주세요"
                          className="w-full border-2 border-gray-100 bg-gray-50 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-orange-400 transition-colors resize-none"
                        />
                      </div>
                    </div>
                    <div className="mt-6 pt-6 border-t border-gray-100 flex gap-3">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="flex-1 border-2 border-gray-200 text-gray-600 hover:border-gray-400 font-bold py-4 rounded-2xl text-base transition-all"
                      >
                        ← 이전
                      </button>
                      <button
                        type="button"
                        onClick={() => setStep(3)}
                        disabled={!name || !phone}
                        className="flex-[2] bg-orange-500 hover:bg-orange-600 disabled:bg-gray-200 disabled:text-gray-400 text-white font-bold py-4 rounded-2xl text-base transition-all hover:scale-[1.02] disabled:hover:scale-100"
                      >
                        다음 단계 →
                      </button>
                    </div>
                  </div>
                )}

                {/* Step 3: 최종 확인 */}
                {step === 3 && (
                  <div className="p-8">
                    <h2 className="text-xl font-black text-gray-900 mb-2">신청 내용을 확인해주세요</h2>
                    <p className="text-gray-500 text-sm mb-7">아래 내용으로 무료 견적을 신청합니다</p>

                    <div className="bg-gray-50 rounded-2xl p-5 space-y-3 mb-6">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">서비스 종류</span>
                        <span className="font-bold text-gray-900">{serviceTypes.find((s) => s.id === serviceType)?.label}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">이름</span>
                        <span className="font-bold text-gray-900">{name}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">연락처</span>
                        <span className="font-bold text-gray-900">{phone}</span>
                      </div>
                      {address && (
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-500">현장 주소</span>
                          <span className="font-bold text-gray-900 text-right max-w-[60%]">{address}</span>
                        </div>
                      )}
                      {detail && (
                        <div className="flex flex-col gap-1 text-sm pt-2 border-t border-gray-200">
                          <span className="text-gray-500">상세 내용</span>
                          <span className="font-medium text-gray-700 leading-relaxed">{detail}</span>
                        </div>
                      )}
                    </div>

                    <div className="bg-orange-50 border border-orange-100 rounded-2xl p-4 mb-6 flex gap-3">
                      <CheckCircle2 size={18} className="text-orange-500 flex-shrink-0 mt-0.5" />
                      <p className="text-sm text-orange-800 leading-relaxed">
                        현장 방문 견적은 <strong>100% 무료</strong>입니다. 신청 후 담당 상담사가 빠르게 연락드립니다.
                      </p>
                    </div>

                    <div className="flex gap-3">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="flex-1 border-2 border-gray-200 text-gray-600 hover:border-gray-400 font-bold py-4 rounded-2xl text-base transition-all"
                      >
                        ← 이전
                      </button>
                      <button
                        type="submit"
                        className="flex-[2] bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 rounded-2xl text-base transition-all hover:scale-[1.02] shadow-lg shadow-orange-200"
                      >
                        무료 견적 신청하기
                      </button>
                    </div>
                    <p className="text-xs text-gray-400 text-center mt-3">
                      * 개인정보는 견적 상담 목적으로만 사용됩니다
                    </p>
                  </div>
                )}
              </form>
            )}
          </div>

          {/* 빠른 연락 */}
          {!submitted && (
            <div className="mt-4 grid grid-cols-2 gap-3">
              <a
                href={`tel:${companyInfo.phone}`}
                className="flex items-center justify-center gap-2 bg-gray-900 hover:bg-black text-white font-bold py-4 rounded-2xl text-sm transition-all"
              >
                <Phone size={16} /> 바로 전화하기
              </a>
              <a
                href="https://open.kakao.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold py-4 rounded-2xl text-sm transition-all"
              >
                <MessageCircle size={16} /> 카카오톡 문의
              </a>
            </div>
          )}
        </div>
      </section>

      {/* 고객 후기 */}
      <section className="py-14 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <p className="text-orange-500 text-xs font-bold tracking-widest uppercase text-center mb-2">REVIEWS</p>
          <h2 className="text-2xl font-black text-gray-900 text-center mb-2">
            고객 후기
          </h2>
          <p className="text-gray-400 text-sm text-center mb-10">실제 고객분들의 생생한 후기입니다</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {reviews.map((r) => (
              <div key={r.name} className="bg-gray-50 rounded-2xl p-5 flex flex-col">
                <div className="flex items-center gap-1 mb-3">
                  {Array.from({ length: r.stars }).map((_, i) => (
                    <Star key={i} size={13} className="fill-orange-400 text-orange-400" />
                  ))}
                </div>
                <p className="text-gray-700 text-sm leading-relaxed flex-1 mb-4">&ldquo;{r.text}&rdquo;</p>
                <div className="flex items-center gap-2 pt-3 border-t border-gray-200">
                  <div className="w-7 h-7 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 text-xs font-black flex-shrink-0">
                    {r.name[0]}
                  </div>
                  <p className="text-xs text-gray-500 font-bold">{r.name} · {r.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  )
}
