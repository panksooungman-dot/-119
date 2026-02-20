'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { stats } from '@/state/company'

gsap.registerPlugin(ScrollTrigger)

function CountUp({ target, suffix, duration }: { target: number; suffix: string; duration: number }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const triggered = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      onEnter: () => {
        if (triggered.current) return
        triggered.current = true
        gsap.to({ val: 0 }, {
          val: target,
          duration,
          ease: 'power2.out',
          onUpdate: function () {
            setCount(Math.round(this.targets()[0].val))
          },
        })
      },
    })

    return () => trigger.kill()
  }, [target, duration])

  return (
    <span ref={ref} className="text-4xl md:text-5xl font-black text-orange-600">
      {count.toLocaleString()}{suffix}
    </span>
  )
}

export default function StatsSection() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const cards = sectionRef.current?.querySelectorAll('.stat-card')
    if (!cards) return

    gsap.fromTo(
      cards,
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.7,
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
    <section className="bg-white py-20 px-6 border-y-4 border-orange-500">
      <div ref={sectionRef} className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-orange-500 text-sm font-bold tracking-widest uppercase mb-3">숫자로 증명하는 실력</p>
          <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-4">
            3,800건 이상의 신뢰를 받은 이유
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            20년 경력의 전문성과 투명한 견적으로 고객 만족도 98%를 달성했습니다
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <div key={stat.label} className="stat-card bg-gradient-to-br from-orange-50 to-white border-2 border-orange-100 rounded-2xl p-8 text-center hover:shadow-xl transition-all hover:scale-105">
              <CountUp target={stat.value} suffix={stat.suffix} duration={stat.duration} />
              <p className="text-gray-700 text-sm mt-3 font-bold">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Differentiator */}
        <div className="mt-12 bg-gradient-to-r from-orange-500 to-orange-600 rounded-2xl p-8 text-center text-white">
          <h3 className="text-2xl md:text-3xl font-black mb-3">
            평균 25% 저렴한 합리적인 가격
          </h3>
          <p className="text-orange-100 text-lg">
            금속 스크랩 현금 정산으로 철거 비용을 절감하고, 투명한 견적으로 숨김 비용이 없습니다
          </p>
        </div>
      </div>
    </section>
  )
}
