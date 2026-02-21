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
    <span ref={ref} className="text-5xl md:text-6xl font-black text-orange-500">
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
    <section className="bg-gray-900 py-24 px-6">
      <div ref={sectionRef} className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-orange-500 text-sm font-bold tracking-widest uppercase mb-4">숫자로 증명하는 실력</p>
          <h2 className="text-4xl md:text-5xl font-black text-white">
            신뢰할 수 있는 <span className="text-orange-500">경기금속.철거</span>
          </h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-12">
          {stats.map((stat) => (
            <div key={stat.label} className="stat-card text-center">
              <CountUp target={stat.value} suffix={stat.suffix} duration={stat.duration} />
              <p className="text-gray-300 text-base mt-3 font-semibold">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
