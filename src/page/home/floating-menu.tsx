'use client'

import { useState, useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { Phone, FileText, Hammer, ChevronLeft, ChevronRight, CircleDollarSign } from 'lucide-react'
import { companyInfo } from '@/state/company'

const menuItems = [
  {
    id: 'estimate',
    label: '무료 견적\n신청',
    icon: FileText,
    href: '#contact',
    highlight: true,
    color: 'bg-orange-500 hover:bg-orange-600',
    textColor: 'text-white',
  },
  {
    id: 'phone',
    label: '전화문의',
    icon: Phone,
    href: `tel:${companyInfo.phone}`,
    highlight: false,
    color: 'bg-white hover:bg-gray-50',
    textColor: 'text-gray-800',
  },
  {
    id: 'portfolio',
    label: '시공사례',
    icon: Hammer,
    href: '#portfolio',
    highlight: false,
    color: 'bg-white hover:bg-gray-50',
    textColor: 'text-gray-800',
  },
  {
    id: 'closure',
    label: '폐업지원금',
    icon: CircleDollarSign,
    href: '#contact',
    highlight: false,
    color: 'bg-white hover:bg-gray-50',
    textColor: 'text-gray-800',
  },
]

export default function FloatingMenu() {
  const [expanded, setExpanded] = useState(true)
  const [visible, setVisible] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  const itemsRef = useRef<HTMLDivElement>(null)

  // Show after scroll past hero
  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 300)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Animate in/out visibility
  useEffect(() => {
    if (!menuRef.current) return
    if (visible) {
      gsap.to(menuRef.current, { x: 0, opacity: 1, duration: 0.4, ease: 'power3.out' })
    } else {
      gsap.to(menuRef.current, { x: 80, opacity: 0, duration: 0.3, ease: 'power2.in' })
    }
  }, [visible])

  // Animate expand/collapse
  useEffect(() => {
    if (!itemsRef.current) return
    const items = itemsRef.current.querySelectorAll('.float-item')
    if (expanded) {
      gsap.to(itemsRef.current, { width: 110, duration: 0.35, ease: 'power3.out' })
      gsap.fromTo(
        items,
        { x: 20, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.3, stagger: 0.06, ease: 'power2.out', delay: 0.1 }
      )
    } else {
      gsap.to(itemsRef.current, { width: 0, duration: 0.3, ease: 'power3.in' })
      gsap.to(items, { x: 20, opacity: 0, duration: 0.2 })
    }
  }, [expanded])

  return (
    <div
      ref={menuRef}
      className="fixed right-0 top-1/2 -translate-y-1/2 z-50 flex items-center opacity-0 translate-x-20"
      style={{ transform: 'translateX(80px) translateY(-50%)' }}
    >
      {/* Toggle button */}
      <button
        onClick={() => setExpanded((v) => !v)}
        className="w-7 h-28 bg-gray-800 hover:bg-gray-700 text-white flex items-center justify-center transition-colors shadow-lg flex-shrink-0"
        aria-label={expanded ? '메뉴 닫기' : '메뉴 열기'}
      >
        {expanded ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
      </button>

      {/* Menu items panel */}
      <div
        ref={itemsRef}
        className="overflow-hidden shadow-xl"
        style={{ width: expanded ? 110 : 0 }}
      >
        <div className="flex flex-col w-[110px]">
          {menuItems.map((item) => {
            const Icon = item.icon
            const isPhone = item.id === 'phone'

            return (
              <a
                key={item.id}
                href={item.href}
                {...(isPhone ? {} : {})}
                className={`float-item flex flex-col items-center justify-center gap-1.5 py-4 px-2 ${item.color} ${item.textColor} transition-colors border-b border-gray-100 last:border-0 min-h-[72px]`}
              >
                <Icon size={18} className={item.highlight ? 'text-white' : 'text-orange-500'} />
                <span
                  className="text-xs font-bold text-center leading-tight whitespace-pre-line"
                >
                  {item.label}
                </span>
              </a>
            )
          })}

          {/* Phone number strip */}
          <div className="bg-orange-500 py-2 px-2 text-center">
            <p className="text-white text-[9px] font-black leading-tight">{companyInfo.phone}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
