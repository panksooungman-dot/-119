'use client'

import { useState, useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { Phone, FileText, Hammer, CircleDollarSign } from 'lucide-react'
import { companyInfo } from '@/state/company'

const menuItems = [
  {
    id: 'estimate',
    label: '무료견적',
    icon: FileText,
    href: '#contact',
    highlight: true,
  },
  {
    id: 'phone',
    label: '전화문의',
    icon: Phone,
    href: `tel:${companyInfo.phone}`,
    highlight: false,
  },
  {
    id: 'portfolio',
    label: '시공사례',
    icon: Hammer,
    href: '#portfolio',
    highlight: false,
  },
  {
    id: 'closure',
    label: '폐업지원금',
    icon: CircleDollarSign,
    href: '#contact',
    highlight: false,
  },
]

export default function FloatingMenu() {
  const [visible, setVisible] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 300)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (!containerRef.current) return
    const items = containerRef.current.querySelectorAll('.float-btn')
    if (visible) {
      gsap.fromTo(
        items,
        { x: 60, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.5, stagger: 0.08, ease: 'back.out(1.4)' }
      )
    } else {
      gsap.to(items, { x: 60, opacity: 0, duration: 0.3, stagger: 0.05, ease: 'power2.in' })
    }
  }, [visible])

  return (
    <div
      ref={containerRef}
      className="fixed right-4 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-3"
    >
      {menuItems.map((item) => {
        const Icon = item.icon
        return (
          <a
            key={item.id}
            href={item.href}
            className={`float-btn group flex flex-col items-center justify-center gap-1 w-14 h-14 rounded-full shadow-lg transition-all duration-200 hover:scale-110 hover:shadow-xl opacity-0 translate-x-16 ${
              item.highlight
                ? 'bg-orange-500 hover:bg-orange-600'
                : 'bg-white hover:bg-orange-50 border border-gray-100'
            }`}
          >
            <Icon
              size={20}
              className={item.highlight ? 'text-white' : 'text-orange-500'}
            />
            <span
              className={`text-[9px] font-black leading-tight text-center ${
                item.highlight ? 'text-white' : 'text-gray-600'
              }`}
            >
              {item.label}
            </span>
          </a>
        )
      })}

      {/* Phone number pill */}
      <a
        href={`tel:${companyInfo.phone}`}
        className="float-btn bg-gray-900 hover:bg-gray-800 text-white rounded-full px-3 py-2 shadow-lg text-center transition-all duration-200 hover:scale-105 opacity-0 translate-x-16"
      >
        <p className="text-[9px] font-black leading-tight whitespace-nowrap">{companyInfo.phone}</p>
      </a>
    </div>
  )
}
