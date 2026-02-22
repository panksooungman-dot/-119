'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  CheckCircle2, ArrowRight, Phone, AlertTriangle,
  BadgeCheck, TrendingDown, Clock, ShieldCheck, ChevronDown, ArrowLeft, Home
} from 'lucide-react'
import { companyInfo } from '@/state/company'

gsap.registerPlugin(ScrollTrigger)

const problems = [
  '철거 비용이 너무 비싸서 폐업을 망설이고 있다',
  '폐업지원금이 있다는데 어디서 신청해야 할지 모른다',
  '원상복구 안 하면 보증금을 못 받을 것 같아 걱정된다',
  '폐업 절차가 너무 복잡하고 막막하다',
]

const supports = [
  {
    title: '최대 600만원',
    subtitle: '폐업 지원금',
    description: '정부 희망리턴패키지를 통해 최대 600만원의 폐업 지원금을 받을 수 있습니다. 신청 자격 확인부터 서류 준비까지 안내해드립니다.',
    icon: BadgeCheck,
    color: 'bg-orange-500',
  },
  {
    title: '철거 비용 절감',
    subtitle: '스크랩 정산 차감',
    description: '철거 시 발생하는 금속·스크랩을 정산하여 철거 비용에서 직접 차감합니다. 실제 부담 비용이 크게 줄어듭니다.',
    icon: TrendingDown,
    color: 'bg-gray-800',
  },
  {
    title: '당일 착수 가능',
    subtitle: '신속 처리',
    description: '임대차 만료일에 맞춰 긴급 철거도 가능합니다. 상담 후 빠르면 다음날 현장 착수합니다.',
    icon: Clock,
    color: 'bg-orange-500',
  },
  {
    title: '완벽한 원상복구',
    subtitle: '보증금 보호',
    description: '임대인이 요구하는 수준으로 원상복구를 완료합니다. 작업 전후 사진 기록을 제공하여 분쟁을 예방합니다.',
    icon: ShieldCheck,
    color: 'bg-gray-800',
  },
]

const eligibility = [
  '소상공인 확인서 발급 가능한 사업자',
  '폐업 예정이거나 폐업 후 3년 이내',
  '사업 기간 1년 이상인 경우',
  '동일 사업으로 재개업 이력 없는 경우',
]

const processSteps = [
  {
    step: '01',
    title: '무료 상담',
    desc: '현장 상황, 업종, 임대 조건 파악. 지원 가능 금액 1차 안내',
    duration: '당일',
  },
  {
    step: '02',
    title: '현장 방문 견적',
    desc: '전문 담당자 방문. 철거 범위 확인 및 스크랩 정산 금액 산출',
    duration: '1~2일',
  },
  {
    step: '03',
    title: '지원금 신청 안내',
    desc: '희망리턴패키지 등 신청 가능한 지원 사업 안내 및 서류 준비 도움',
    duration: '동시 진행',
  },
  {
    step: '04',
    title: '철거 시공',
    desc: '안전 시공 및 금속 스크랩 분리 수거. 폐기물 적법 처리',
    duration: '1~5일',
  },
  {
    step: '05',
    title: '원상복구 완료',
    desc: '청소 마무리 및 작업 전후 사진 제공. 보증금 반환 지원',
    duration: '완료',
  },
]

const faqs = [
  {
    q: '폐업지원금은 누가 신청할 수 있나요?',
    a: '소상공인 확인서를 발급받을 수 있는 사업자라면 신청 가능합니다. 폐업 예정이거나 폐업 후 3년 이내라면 지원 대상이 됩니다. 정확한 자격 여부는 무료 상담을 통해 확인해드립니다.',
  },
  {
    q: '철거 비용에서 실제로 얼마나 절감되나요?',
    a: '현장에 따라 다르지만, 금속·스크랩 정산을 통해 평균 20~40% 비용 절감이 가능합니다. 현장 방문 견적 시 정확한 정산 금액을 안내해드립니다.',
  },
  {
    q: '원상복구를 안 하면 어떻게 되나요?',
    a: '임대차 계약에 따라 원상복구 의무가 있으며, 이행하지 않으면 보증금에서 공제되거나 별도 청구될 수 있습니다. 저희가 임대인 요구 수준에 맞게 완벽하게 처리해드립니다.',
  },
  {
    q: '폐업 후에도 신청할 수 있나요?',
    a: '네, 폐업 후 3년 이내라면 일부 지원 프로그램 신청이 가능합니다. 단, 철거는 폐업 전에 진행해야 원상복구 분쟁이 없으므로 가급적 폐업 전에 문의 주세요.',
  },
]

function FaqItem({ q, a }: { q: string; a: string }) {
  return (
    <details className="group border-b border-gray-100 last:border-0">
      <summary className="flex items-center justify-between py-4 cursor-pointer list-none">
        <span className="text-sm font-bold text-gray-900 pr-4">{q}</span>
        <ChevronDown size={16} className="text-orange-500 flex-shrink-0 group-open:rotate-180 transition-transform duration-200" />
      </summary>
      <p className="text-sm text-gray-500 leading-relaxed pb-4">{a}</p>
    </details>
  )
}

export default function ClosureFundPage() {
  const heroRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const els = heroRef.current?.querySelectorAll('.hero-anim')
    if (!els) return
    gsap.fromTo(
      els,
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: 'power3.out' }
    )
  }, [])

  useEffect(() => {
    document.querySelectorAll('.scroll-anim').forEach((el) => {
      gsap.fromTo(
        el,
        { y: 40, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.7, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 82%' },
        }
      )
    })
  }, [])

  return (
    <div className="pt-16">
      {/* Navigation Buttons */}
      <div className="fixed top-20 left-4 md:left-6 z-40 flex gap-2">
        <button
          onClick={() => window.history.back()}
          className="flex items-center gap-2 bg-white/90 hover:bg-white text-gray-900 font-bold px-4 py-2 rounded-lg shadow-lg transition-all duration-200 hover:scale-105 backdrop-blur-sm"
        >
          <ArrowLeft size={18} />
          <span className="hidden sm:inline">뒤로가기</span>
        </button>
        <Link
          href="/"
          className="flex items-center gap-2 bg-orange-500/90 hover:bg-orange-500 text-white font-bold px-4 py-2 rounded-lg shadow-lg transition-all duration-200 hover:scale-105 backdrop-blur-sm"
        >
          <Home size={18} />
          <span className="hidden sm:inline">홈으로</span>
        </Link>
      </div>

      {/* Hero */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden">
        {/* 배경 이미지 — 폐업 상가 */}
        <img
          src="/closure-bg.jpg"
          alt="폐업 지원금"
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* 어두운 오버레이 */}
        <div className="absolute inset-0 bg-gray-950/30" />
        {/* 노란 광원 */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-yellow-400/10 rounded-full blur-3xl" />
        </div>

        <div ref={heroRef} className="relative z-10 w-full max-w-3xl mx-auto px-6 py-32 text-center text-white">
          <div className="hero-anim inline-flex items-center gap-2 bg-yellow-400/20 border border-yellow-400/40 rounded-full px-4 py-1.5 mb-6">
            <span className="text-yellow-400 text-xs font-bold tracking-widest uppercase">2026년 최신 정보</span>
          </div>

          <p className="hero-anim text-2xl md:text-3xl font-black text-white mb-2">2026년</p>
          <h1
            className="hero-anim text-5xl md:text-7xl font-black text-yellow-400 mb-8 leading-tight"
            style={{ textShadow: '0 0 60px rgba(250,204,21,0.5)' }}
          >
            폐업지원금
          </h1>

          <p className="hero-anim text-xl md:text-2xl font-bold text-white mb-3 leading-relaxed">
            경기금속.철거로{' '}
            <span className="bg-yellow-400 text-gray-900 px-3 py-0.5 rounded-lg">600만원 지원</span>
            받고
          </p>
          <p className="hero-anim text-xl md:text-2xl font-bold text-white mb-12">
            <span className="text-yellow-400">무료로</span> 폐업하세요!
          </p>

          <div className="hero-anim flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#contact-section"
              className="inline-flex items-center justify-center gap-2 bg-yellow-400 hover:bg-yellow-300 text-gray-900 font-black px-10 py-4 rounded-full text-base transition-all hover:scale-105 shadow-2xl shadow-yellow-400/30"
            >
              무료 상담 신청 <ArrowRight size={16} />
            </a>
            <Link
              href="/application"
              className="inline-flex items-center justify-center gap-2 border-2 border-white/40 text-white hover:border-yellow-400 hover:text-yellow-400 font-bold px-10 py-4 rounded-full text-base transition-all"
            >
              <Phone size={16} /> 3초만에 견적문의
            </Link>
          </div>
        </div>
      </section>

      {/* Problems */}
      <section className="py-20 px-6 bg-orange-500">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="scroll-anim text-2xl md:text-3xl font-black text-white mb-10">
            혹시 이런 고민을 하고 계신가요?
          </h2>
          <div className="scroll-anim grid sm:grid-cols-2 gap-4">
            {problems.map((p) => (
              <div key={p} className="flex items-start gap-3 bg-white/15 rounded-2xl px-5 py-4 text-left">
                <CheckCircle2 size={18} className="text-white flex-shrink-0 mt-0.5" />
                <p className="text-white text-sm font-medium leading-relaxed">{p}</p>
              </div>
            ))}
          </div>
          <p className="scroll-anim text-orange-100 mt-8 text-base font-bold">
            경기금속.철거가 모두 해결해드립니다
          </p>
        </div>
      </section>

      {/* Support details */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <p className="scroll-anim text-orange-500 text-sm font-bold tracking-widest uppercase mb-3">지원 내용</p>
            <h2 className="scroll-anim text-3xl md:text-4xl font-black text-gray-900">
              4가지 핵심 지원
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {supports.map((s) => {
              const Icon = s.icon
              return (
                <div key={s.title} className="scroll-anim flex gap-5 p-6 rounded-2xl bg-gray-50 hover:bg-gray-100 transition-colors">
                  <div className={`w-12 h-12 ${s.color} rounded-2xl flex items-center justify-center flex-shrink-0`}>
                    <Icon size={22} className="text-white" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-orange-500 mb-1">{s.subtitle}</p>
                    <h3 className="text-xl font-black text-gray-900 mb-2">{s.title}</h3>
                    <p className="text-sm text-gray-500 leading-relaxed">{s.description}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Eligibility */}
      <section className="py-20 px-6 bg-gray-950 text-white">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="scroll-anim text-orange-400 text-sm font-bold tracking-widest uppercase mb-3">신청 자격</p>
              <h2 className="scroll-anim text-3xl md:text-4xl font-black mb-6 leading-tight">
                이런 분들이<br />신청 가능해요
              </h2>
              <ul className="space-y-3">
                {eligibility.map((item) => (
                  <li key={item} className="scroll-anim flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-orange-500 flex items-center justify-center flex-shrink-0">
                      <CheckCircle2 size={12} className="text-white" />
                    </div>
                    <span className="text-gray-300 text-sm">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="scroll-anim text-gray-500 text-xs mt-6 leading-relaxed">
                * 정확한 자격 여부는 무료 상담을 통해 확인해드립니다.
              </p>
            </div>
            <div className="scroll-anim relative">
              <img
                src="/closure-fund-image.jpg"
                alt="폐업 상가 철거"
                className="w-full h-72 object-cover rounded-2xl"
              />
              <div className="absolute -bottom-4 -left-4 bg-orange-500 rounded-2xl p-5 shadow-xl">
                <p className="text-white text-3xl font-black">600<span className="text-lg">만원</span></p>
                <p className="text-orange-100 text-xs font-bold mt-0.5">최대 지원 금액</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="scroll-anim text-orange-500 text-sm font-bold tracking-widest uppercase mb-3">진행 과정</p>
            <h2 className="scroll-anim text-3xl md:text-4xl font-black text-gray-900">5단계로 완료</h2>
          </div>
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 bg-gray-100 -translate-x-1/2" />
            <div className="space-y-8">
              {processSteps.map((s, i) => (
                <div
                  key={s.step}
                  className={`scroll-anim relative flex gap-6 items-start ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                >
                  {/* Center dot */}
                  <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center text-white text-xs font-black z-10 flex-shrink-0">
                    {s.step}
                  </div>
                  {/* Content */}
                  <div className={`ml-16 md:ml-0 md:w-[45%] bg-gray-50 rounded-2xl p-5 ${i % 2 === 0 ? 'md:mr-auto md:pr-12' : 'md:ml-auto md:pl-12'}`}>
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-black text-gray-900">{s.title}</h3>
                      <span className="text-xs bg-orange-100 text-orange-600 font-bold px-2 py-0.5 rounded-full">{s.duration}</span>
                    </div>
                    <p className="text-sm text-gray-500 leading-relaxed">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <p className="scroll-anim text-orange-500 text-sm font-bold tracking-widest uppercase mb-3">자주 묻는 질문</p>
            <h2 className="scroll-anim text-3xl font-black text-gray-900">FAQ</h2>
          </div>
          <div className="scroll-anim bg-white rounded-2xl p-6 shadow-sm">
            {faqs.map((faq) => (
              <FaqItem key={faq.q} q={faq.q} a={faq.a} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="contact-section" className="py-20 px-6 bg-gray-950 text-white text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="scroll-anim text-3xl md:text-4xl font-black mb-4 leading-tight">
            지금 바로 무료 상담하세요
          </h2>
          <p className="scroll-anim text-gray-400 mb-8 leading-relaxed">
            상담은 무료입니다. 지원 가능한 금액과 철거 비용을 동시에 안내해드립니다.
          </p>
          <div className="scroll-anim flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/application"
              className="inline-flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-black px-8 py-4 rounded-full text-base transition-all hover:scale-105"
            >
              <Phone size={18} /> 3초만에 견적문의
            </Link>
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 border-2 border-gray-600 text-gray-300 hover:border-white hover:text-white font-bold px-8 py-4 rounded-full text-base transition-all"
            >
              홈으로 돌아가기
            </Link>
          </div>
          <p className="scroll-anim text-gray-600 text-xs mt-6">평일 08:00 ~ 18:00 · 긴급 철거 24시간 대응</p>
        </div>
      </section>

    </div>
  )
}
