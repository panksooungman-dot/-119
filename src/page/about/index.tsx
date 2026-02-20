'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  CheckCircle2,
  Phone,
  Mail,
  MapPin,
  Clock,
  Award,
  Users,
  Target,
  Shield,
  ArrowLeft,
  Home,
} from 'lucide-react'
import { companyInfo, stats, reasons } from '@/state/company'

gsap.registerPlugin(ScrollTrigger)

export default function AboutPage() {
  const heroRef = useRef<HTMLDivElement>(null)
  const missionRef = useRef<HTMLDivElement>(null)
  const valuesRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (heroRef.current) {
      gsap.fromTo(
        heroRef.current.querySelectorAll('.hero-anim'),
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: 'power3.out' }
      )
    }

    if (missionRef.current) {
      gsap.fromTo(
        missionRef.current.querySelectorAll('.mission-anim'),
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: missionRef.current,
            start: 'top 75%',
          },
        }
      )
    }

    if (valuesRef.current) {
      gsap.fromTo(
        valuesRef.current.querySelectorAll('.value-card'),
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: valuesRef.current,
            start: 'top 75%',
          },
        }
      )
    }
  }, [])

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Nav */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-gray-900/95 backdrop-blur-sm border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
          <button
            onClick={() => window.history.back()}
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

      {/* Hero Section */}
      <section className="pt-28 pb-16 px-6 bg-gradient-to-b from-gray-950 to-gray-900 text-white">
        <div className="max-w-7xl mx-auto" ref={heroRef}>
          <div className="text-center mb-12">
            <p className="hero-anim text-orange-400 text-sm font-bold tracking-widest uppercase mb-4">
              COMPANY INTRODUCTION
            </p>
            <h1 className="hero-anim text-4xl md:text-6xl font-black leading-tight mb-6">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">
                경기금속.철거
              </span>
            </h1>
            <p className="hero-anim text-2xl md:text-3xl font-black text-white mb-6">
              함께 성장하는 파트너로서의 약속
            </p>
            <p className="hero-anim text-gray-400 text-lg max-w-3xl mx-auto leading-relaxed">
              20년 이상의 풍부한 경험과 전문성으로 모든 이해관계자로부터 신뢰받는 최고의 파트너로 인정받으며,
              안전하고 신속한 시공, 투명한 견적으로 최상의 서비스를 제공하는 우수한 기업이 되겠습니다.
            </p>
          </div>

          {/* Stats */}
          <div className="hero-anim grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-gradient-to-br from-orange-500/20 to-orange-600/10 rounded-2xl p-6 border border-orange-500/30 text-center"
              >
                <p className="text-4xl md:text-5xl font-black text-orange-400 mb-2">
                  {stat.value}
                  {stat.suffix}
                </p>
                <p className="text-sm text-gray-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Business Areas */}
      <section className="py-20 px-6 bg-white" ref={missionRef}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="mission-anim text-orange-500 text-sm font-bold tracking-widest uppercase mb-3">
              BUSINESS AREAS
            </p>
            <h2 className="mission-anim text-3xl md:text-4xl font-black text-gray-900 mb-4">
              전문 분야
            </h2>
            <p className="mission-anim text-gray-600 max-w-2xl mx-auto">
              20년 이상 축적된 노하우로 다양한 철거·복구 서비스를 제공합니다
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            <div className="mission-anim bg-gradient-to-br from-orange-50 to-white border-2 border-orange-100 rounded-2xl p-6 hover:shadow-xl transition-all group">
              <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Shield size={24} className="text-white" />
              </div>
              <h3 className="text-xl font-black text-gray-900 mb-2">건물 철거</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                노후 건물, 공장, 창고 등 모든 규모의 건물 완전 철거 및 해체 전문
              </p>
            </div>

            <div className="mission-anim bg-gradient-to-br from-orange-50 to-white border-2 border-orange-100 rounded-2xl p-6 hover:shadow-xl transition-all group">
              <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Target size={24} className="text-white" />
              </div>
              <h3 className="text-xl font-black text-gray-900 mb-2">인테리어 철거</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                사무실, 상가, 주택 내부 인테리어 철거 및 리모델링 전 단계 처리
              </p>
            </div>

            <div className="mission-anim bg-gradient-to-br from-orange-50 to-white border-2 border-orange-100 rounded-2xl p-6 hover:shadow-xl transition-all group">
              <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Users size={24} className="text-white" />
              </div>
              <h3 className="text-xl font-black text-gray-900 mb-2">원상복구</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                임대차 종료, 폐업 시 원상복구 공사 전문. 보증금 반환 지원
              </p>
            </div>

            <div className="mission-anim bg-gradient-to-br from-orange-50 to-white border-2 border-orange-100 rounded-2xl p-6 hover:shadow-xl transition-all group">
              <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Award size={24} className="text-white" />
              </div>
              <h3 className="text-xl font-black text-gray-900 mb-2">금속 스크랩</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                철거 시 발생하는 금속 분리 수거 및 현금 정산으로 비용 절감
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Service Promise */}
      <section className="py-20 px-6 bg-gradient-to-br from-orange-50 to-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-orange-500 text-sm font-bold tracking-widest uppercase mb-3">
              OUR PROMISE
            </p>
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-4">
              우리의 약속
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              20년 경력을 바탕으로 고객과의 약속을 최우선으로 지킵니다
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-2xl p-6 border-2 border-orange-200 shadow-lg">
              <div className="w-14 h-14 bg-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield size={28} className="text-white" />
              </div>
              <h3 className="text-xl font-black text-gray-900 text-center mb-3">안전</h3>
              <p className="text-sm text-gray-600 text-center leading-relaxed">
                안전을 최대한 준수하여 서비스를 제공합니다
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 border-2 border-orange-200 shadow-lg">
              <div className="w-14 h-14 bg-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target size={28} className="text-white" />
              </div>
              <h3 className="text-xl font-black text-gray-900 text-center mb-3">환경</h3>
              <p className="text-sm text-gray-600 text-center leading-relaxed">
                환경을 최대한 준수하여 작업을 진행합니다
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 border-2 border-orange-200 shadow-lg">
              <div className="w-14 h-14 bg-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 size={28} className="text-white" />
              </div>
              <h3 className="text-xl font-black text-gray-900 text-center mb-3">주의법규</h3>
              <p className="text-sm text-gray-600 text-center leading-relaxed">
                주의법규를 최대한 준수하며 조심히 작업합니다
              </p>
            </div>
          </div>

          {/* Main Promise Box */}
          <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-3xl p-10 text-center shadow-2xl">
            <div className="max-w-3xl mx-auto">
              <h3 className="text-3xl md:text-4xl font-black text-white mb-4">
                점검에서 완성물까지 한번에 합니다
              </h3>
              <p className="text-orange-100 text-lg mb-6">
                공사 약속시간을 일석이 지켜주로 노력하며, 원칙으로 하며 작업을 하겠습니다
              </p>
              <div className="inline-flex items-center gap-3 bg-white/20 backdrop-blur-sm text-white px-6 py-3 rounded-full border-2 border-white/30">
                <Award size={24} />
                <span className="font-black text-lg">경력 20년의 전문성</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Safety & Complaint Management */}
      <section className="py-20 px-6 bg-gray-950 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-black mb-6 leading-tight">
              시공만큼 중요한 건 바로,<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">
                안전 민원관리
              </span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-10">
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8 hover:border-orange-500 transition-all">
              <div className="mb-4">
                <span className="text-4xl font-black text-orange-400">01</span>
              </div>
              <h3 className="text-2xl font-black mb-4">시공의 시작은 &ldquo;안전계획&rdquo;부터</h3>
              <p className="text-gray-400 leading-relaxed">
                현장 주변의 위험 요소 분석부터 동선 파악, 공정별 위험 예측까지 사고를 사전에 방지할 수 있도록 철저한 안전 기반을 마련합니다.
              </p>
            </div>

            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8 hover:border-orange-500 transition-all">
              <div className="mb-4">
                <span className="text-4xl font-black text-orange-400">02</span>
              </div>
              <h3 className="text-2xl font-black mb-4">시공 중 &ldquo;현장 안전관리&rdquo;는 기본</h3>
              <p className="text-gray-400 leading-relaxed">
                안전장비 착용 확인, 진입 금지구역 통제, 위험 작업 상시 감독까지 모든 공정에서 사고 없이 마무리될 수 있도록 철저히 관리합니다.
              </p>
            </div>

            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8 hover:border-orange-500 transition-all">
              <div className="mb-4">
                <span className="text-4xl font-black text-orange-400">03</span>
              </div>
              <h3 className="text-2xl font-black mb-4">시공 품질만큼 중요한 &ldquo;민원관리&rdquo;</h3>
              <p className="text-gray-400 leading-relaxed">
                소음, 분진, 차량 통행 문제 등으로 인한 민원을 최소화하기 위해 이웃 주민 관리와 현장 상황까지 현장 작업자가 철저히 관리합니다.
              </p>
            </div>
          </div>

          {/* Bottom Banner */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-8 text-center">
            <h3 className="text-2xl md:text-3xl font-black text-white">
              시공 시작부터 마무리까지 완벽하고 확실하게 책임집니다.
            </h3>
          </div>
        </div>
      </section>

      {/* Company Strength */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-orange-500 text-sm font-bold tracking-widest uppercase mb-3">
              OUR STRENGTH
            </p>
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-4">
              경기금속.철거의 강점
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-8 border-2 border-gray-100 hover:border-orange-500 transition-all">
              <h3 className="text-2xl font-black text-gray-900 mb-4 flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center">
                  <CheckCircle2 size={20} className="text-white" />
                </div>
                20년 경험과 전문성
              </h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                인천·경기 지역에서 20년 이상 철거 사업을 운영하며 쌓은 풍부한 경험과 노하우로
                어떤 현장도 안전하고 완벽하게 처리합니다.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-orange-500 font-bold">•</span>
                  <span>3,800건 이상의 누적 시공 실적</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-500 font-bold">•</span>
                  <span>45명의 전문 인력 보유</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-500 font-bold">•</span>
                  <span>98% 고객 만족도 달성</span>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-2xl p-8 border-2 border-gray-100 hover:border-orange-500 transition-all">
              <h3 className="text-2xl font-black text-gray-900 mb-4 flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center">
                  <CheckCircle2 size={20} className="text-white" />
                </div>
                표준화된 시공 프로세스
              </h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                검증된 품질의 표준화된 시공 및 투명하고 합리적인 견적으로
                고객이 신뢰할 수 있는 서비스를 제공합니다.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-orange-500 font-bold">•</span>
                  <span>숨김 비용 없는 투명한 견적서</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-500 font-bold">•</span>
                  <span>안전 관리 계획 수립 및 준수</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-500 font-bold">•</span>
                  <span>합법적 폐기물 처리 증빙 제공</span>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-2xl p-8 border-2 border-gray-100 hover:border-orange-500 transition-all">
              <h3 className="text-2xl font-black text-gray-900 mb-4 flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center">
                  <CheckCircle2 size={20} className="text-white" />
                </div>
                신속한 대응 시스템
              </h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                당일 현장 방문 가능. 고객의 긴급한 요청에도 빠르게 대응하여
                시간을 절약해드립니다.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-orange-500 font-bold">•</span>
                  <span>전화 한 통이면 무료 견적 가능</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-500 font-bold">•</span>
                  <span>당일 현장 방문 및 견적 산출</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-500 font-bold">•</span>
                  <span>신속한 일정 조율 및 시공</span>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-2xl p-8 border-2 border-gray-100 hover:border-orange-500 transition-all">
              <h3 className="text-2xl font-black text-gray-900 mb-4 flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center">
                  <CheckCircle2 size={20} className="text-white" />
                </div>
                합리적인 비용 절감
              </h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                금속 스크랩 현금 정산 서비스로 철거 비용을 절감하고,
                최저가 보장으로 합리적인 가격을 제시합니다.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-orange-500 font-bold">•</span>
                  <span>스크랩 현금 정산으로 비용 절감</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-500 font-bold">•</span>
                  <span>최저가 보장 시스템</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-500 font-bold">•</span>
                  <span>추가 비용 발생 없음</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Company History */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-orange-500 text-sm font-bold tracking-widest uppercase mb-3">
              HISTORY
            </p>
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-4">
              회사 연혁
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              20년 이상 쌓아온 신뢰와 전문성의 역사
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <div className="space-y-6">
              {/* Timeline Item */}
              <div className="flex gap-6 group">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center text-white font-black text-sm group-hover:scale-110 transition-transform">
                    2003
                  </div>
                  <div className="w-0.5 h-full bg-gradient-to-b from-orange-500 to-gray-200 mt-2" />
                </div>
                <div className="flex-1 pb-8">
                  <h3 className="text-xl font-black text-gray-900 mb-2">경기금속.철거 설립</h3>
                  <p className="text-gray-600">
                    인천·경기 지역 철거 전문 업체로 시작. 건물 철거, 인테리어 철거 사업 개시
                  </p>
                </div>
              </div>

              <div className="flex gap-6 group">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center text-white font-black text-sm group-hover:scale-110 transition-transform">
                    2008
                  </div>
                  <div className="w-0.5 h-full bg-gradient-to-b from-orange-500 to-gray-200 mt-2" />
                </div>
                <div className="flex-1 pb-8">
                  <h3 className="text-xl font-black text-gray-900 mb-2">사업 영역 확장</h3>
                  <p className="text-gray-600">
                    금속 스크랩 처리 및 폐기물 처리 사업 진출. 원스톱 서비스 체계 구축
                  </p>
                </div>
              </div>

              <div className="flex gap-6 group">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center text-white font-black text-sm group-hover:scale-110 transition-transform">
                    2015
                  </div>
                  <div className="w-0.5 h-full bg-gradient-to-b from-orange-500 to-gray-200 mt-2" />
                </div>
                <div className="flex-1 pb-8">
                  <h3 className="text-xl font-black text-gray-900 mb-2">누적 시공 2,000건 돌파</h3>
                  <p className="text-gray-600">
                    고객 만족도 95% 달성. 인천·경기 대표 철거 전문 업체로 자리매김
                  </p>
                </div>
              </div>

              <div className="flex gap-6 group">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center text-white font-black text-sm group-hover:scale-110 transition-transform">
                    2020
                  </div>
                  <div className="w-0.5 h-full bg-gradient-to-b from-orange-500 to-gray-200 mt-2" />
                </div>
                <div className="flex-1 pb-8">
                  <h3 className="text-xl font-black text-gray-900 mb-2">전문 인력 40명 돌파</h3>
                  <p className="text-gray-600">
                    폐업지원금 컨설팅 서비스 개시. 원상복구 전문팀 구축
                  </p>
                </div>
              </div>

              <div className="flex gap-6 group">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center text-white font-black text-sm shadow-lg group-hover:scale-110 transition-transform">
                    2024
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-black text-gray-900 mb-2">누적 시공 3,800건 달성</h3>
                  <p className="text-gray-600 mb-3">
                    고객 만족도 98% 기록. 전문 인력 45명 보유. 인천·경기 최고의 철거 전문 기업으로 성장
                  </p>
                  <div className="inline-flex items-center gap-2 bg-orange-50 text-orange-700 px-4 py-2 rounded-full text-sm font-bold border border-orange-200">
                    <CheckCircle2 size={16} />
                    현재
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Support Services */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-orange-500 text-sm font-bold tracking-widest uppercase mb-3">
              SUPPORT SERVICES
            </p>
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-4">
              추가 지원 서비스
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              철거뿐만 아니라 폐업 관련 다양한 지원 서비스를 제공합니다
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-8 border-2 border-orange-100 hover:shadow-xl transition-all">
              <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center mb-4">
                <CheckCircle2 size={24} className="text-white" />
              </div>
              <h3 className="text-2xl font-black text-gray-900 mb-4">개인 사업자 지원</h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                폐업 시 필요한 각종 지원금 신청부터 정산까지 전문 컨설팅을 제공합니다.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-orange-500 font-bold">•</span>
                  <span>폐업지원금 신청 대행 서비스</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-500 font-bold">•</span>
                  <span>각종 정부 지원금 안내 및 신청</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-500 font-bold">•</span>
                  <span>폐업 관련 서류 작성 지원</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-500 font-bold">•</span>
                  <span>보증금 반환 절차 도움</span>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-2xl p-8 border-2 border-orange-100 hover:shadow-xl transition-all">
              <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center mb-4">
                <Award size={24} className="text-white" />
              </div>
              <h3 className="text-2xl font-black text-gray-900 mb-4">원스톱 폐업 서비스</h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                철거부터 폐업 정산까지 한 번에 처리하는 토탈 솔루션을 제공합니다.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-orange-500 font-bold">•</span>
                  <span>철거 + 원상복구 일괄 처리</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-500 font-bold">•</span>
                  <span>폐기물 처리 및 정산</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-500 font-bold">•</span>
                  <span>금속 스크랩 현금 정산</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-500 font-bold">•</span>
                  <span>사후 관리 및 상담</span>
                </li>
              </ul>
            </div>
          </div>

          {/* CTA Box */}
          <div className="mt-8 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl p-8 text-center text-white">
            <h3 className="text-2xl font-black mb-3">폐업 관련 지원이 필요하신가요?</h3>
            <p className="text-orange-100 mb-6 max-w-2xl mx-auto">
              철거부터 폐업지원금, 정산까지 모든 과정을 전문가가 함께 합니다.
              폐업지원금에 대해 더 알아보세요.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="/closure-fund"
                className="inline-flex items-center justify-center gap-2 bg-white text-orange-600 font-black px-8 py-3 rounded-xl hover:bg-orange-50 transition-colors"
              >
                폐업지원금 자세히 보기
              </Link>
              <Link
                href="/application"
                className="inline-flex items-center justify-center gap-2 bg-white/20 backdrop-blur-sm text-white font-black px-8 py-3 rounded-xl hover:bg-white/30 transition-colors border-2 border-white/30"
              >
                <Phone size={20} />
                무료 상담 신청하기
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 px-6 bg-white" ref={valuesRef}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-orange-500 text-sm font-bold tracking-widest uppercase mb-3">
              CORE VALUES
            </p>
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-4">
              경기금속.철거를 선택해야 하는 이유
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              고객의 신뢰를 최우선으로, 전문성과 안전을 바탕으로 최상의 서비스를 제공합니다.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {reasons.map((reason, idx) => (
              <div
                key={reason.title}
                className="value-card bg-white p-6 rounded-2xl border-2 border-gray-100 hover:border-orange-500 hover:shadow-xl transition-all group"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <CheckCircle2 size={24} className="text-white" />
                </div>
                <h3 className="text-lg font-black text-gray-900 mb-2">{reason.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{reason.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Company Info */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-4">오시는 길</h2>
            <p className="text-gray-600">
              언제든지 편하게 연락주세요. 친절하게 상담해드리겠습니다.
            </p>
          </div>

          <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-3xl p-8 border-2 border-gray-200">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin size={20} className="text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-500 mb-1">주소</p>
                    <p className="text-gray-900 font-semibold">{companyInfo.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone size={20} className="text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-500 mb-1">전화번호</p>
                    <a
                      href={`tel:${companyInfo.phone}`}
                      className="text-gray-900 font-semibold hover:text-orange-500 transition-colors"
                    >
                      {companyInfo.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Mail size={20} className="text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-500 mb-1">이메일</p>
                    <a
                      href={`mailto:${companyInfo.email}`}
                      className="text-gray-900 font-semibold hover:text-orange-500 transition-colors"
                    >
                      {companyInfo.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Clock size={20} className="text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-500 mb-1">영업시간</p>
                    <p className="text-gray-900 font-semibold">{companyInfo.businessHours}</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-center">
                <Link
                  href="/application"
                  className="inline-flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-black py-4 px-8 rounded-2xl text-lg transition-all shadow-lg hover:shadow-xl"
                >
                  <Phone size={20} />
                  무료 견적 신청하기
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
