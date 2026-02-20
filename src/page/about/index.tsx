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
              ABOUT US
            </p>
            <h1 className="hero-anim text-4xl md:text-6xl font-black leading-tight mb-6">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">
                경기금속.철거
              </span>
              <br />
              회사소개
            </h1>
            <p className="hero-anim text-gray-400 text-lg max-w-3xl mx-auto leading-relaxed">
              20년 이상의 풍부한 경험과 전문성으로 고객의 신뢰를 받는 철거 전문 기업입니다.
              안전하고 신속한 시공, 투명한 견적으로 최상의 서비스를 제공합니다.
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

      {/* Mission & Vision */}
      <section className="py-20 px-6 bg-white" ref={missionRef}>
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="mission-anim">
              <div className="w-14 h-14 bg-orange-500 rounded-2xl flex items-center justify-center mb-4">
                <Target size={28} className="text-white" />
              </div>
              <h2 className="text-3xl font-black text-gray-900 mb-4">우리의 미션</h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                고객의 안전과 만족을 최우선으로 하며, 전문적이고 신속한 철거 서비스를 통해
                고객의 새로운 시작을 돕습니다.
              </p>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <Shield size={20} className="text-orange-500 flex-shrink-0 mt-0.5" />
                  <p className="text-gray-700">안전을 최우선으로 하는 시공</p>
                </div>
                <div className="flex items-start gap-3">
                  <Users size={20} className="text-orange-500 flex-shrink-0 mt-0.5" />
                  <p className="text-gray-700">고객 만족을 위한 끊임없는 노력</p>
                </div>
                <div className="flex items-start gap-3">
                  <Award size={20} className="text-orange-500 flex-shrink-0 mt-0.5" />
                  <p className="text-gray-700">전문성과 신뢰를 바탕으로 한 서비스</p>
                </div>
              </div>
            </div>

            <div className="mission-anim">
              <div className="w-14 h-14 bg-orange-500 rounded-2xl flex items-center justify-center mb-4">
                <Award size={28} className="text-white" />
              </div>
              <h2 className="text-3xl font-black text-gray-900 mb-4">우리의 비전</h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                인천·경기 지역을 넘어 대한민국을 대표하는 철거 전문 기업으로 성장하여,
                업계의 새로운 기준을 제시하는 선도 기업이 되겠습니다.
              </p>
              <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-6 border border-gray-200">
                <p className="text-gray-800 font-bold mb-2">2030 목표</p>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• 연간 시공 건수 500건 달성</li>
                  <li>• 고객 만족도 99% 달성</li>
                  <li>• 친환경 철거 기술 선도</li>
                  <li>• 전문 인력 100명 이상 보유</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 px-6 bg-gray-50" ref={valuesRef}>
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
