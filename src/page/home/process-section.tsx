'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Phone, MapPin, FileCheck, ShieldCheck } from 'lucide-react'
import { process } from '@/state/company'

gsap.registerPlugin(ScrollTrigger)

const iconMap: Record<string, React.ElementType> = {
  'phone': Phone,
  'map-pin': MapPin,
  'file-check': FileCheck,
  'shield-check': ShieldCheck,
}

export default function ProcessSection() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const items = sectionRef.current?.querySelectorAll('.process-item')
    if (!items) return

    gsap.fromTo(
      items,
      { x: -50, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 0.7,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
        },
      }
    )

    // Animate the connecting line
    const line = sectionRef.current?.querySelector('.process-line')
    if (line) {
      gsap.fromTo(
        line,
        { scaleY: 0 },
        {
          scaleY: 1,
          duration: 1.5,
          ease: 'power2.out',
          transformOrigin: 'top',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
          },
        }
      )
    }
  }, [])

  return (
    <section id="process" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left: Image */}
          <div className="relative">
            <div className="relative overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80"
                alt="철거 진행 과정"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 to-transparent" />
            </div>
            {/* Floating badge */}
            <div className="absolute -right-4 -bottom-4 bg-orange-500 text-white p-6 shadow-xl">
              <p className="text-3xl font-black">20+</p>
              <p className="text-xs font-bold mt-1">년 경력</p>
            </div>
          </div>

          {/* Right: Process steps */}
          <div ref={sectionRef}>
            <p className="text-orange-500 text-sm font-bold tracking-widest uppercase mb-3">진행절차</p>
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-10 leading-tight">
              4단계로 완성되는
              <br />
              안심 철거 서비스
            </h2>

            <div className="relative">
              {/* Vertical line */}
              <div className="absolute left-5 top-6 bottom-6 w-0.5 bg-gray-100">
                <div className="process-line absolute inset-0 bg-orange-500" />
              </div>

              <div className="space-y-8">
                {process.map((step) => {
                  const Icon = iconMap[step.icon]
                  return (
                    <div key={step.step} className="process-item flex gap-6 relative">
                      {/* Step circle */}
                      <div className="flex-shrink-0 w-10 h-10 bg-orange-500 flex items-center justify-center z-10">
                        <Icon size={18} className="text-white" />
                      </div>
                      <div className="pt-1.5">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-black text-orange-500">STEP {step.step}</span>
                        </div>
                        <h3 className="text-lg font-black text-gray-900 mb-1">{step.title}</h3>
                        <p className="text-gray-500 text-sm leading-relaxed">{step.description}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
