'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { Phone, Menu, X } from 'lucide-react'
import { companyInfo } from '@/state/company'

function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { href: '#services', label: '서비스' },
    { href: '#portfolio', label: '시공사례' },
    { href: '#process', label: '진행절차' },
    { href: '/closure-fund', label: '폐업지원금' },
    { href: '/about', label: '회사소개' },
    { href: '#contact', label: '문의하기' },
  ]

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('#')) {
      e.preventDefault()
      const targetId = href.substring(1)
      const targetElement = document.getElementById(targetId)

      if (targetElement) {
        const headerOffset = 64 // Header height
        const elementPosition = targetElement.getBoundingClientRect().top
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        })

        // Close mobile menu if open
        setMenuOpen(false)
      }
    }
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-md' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center">
          <img
            src={scrolled ? "/logo.svg" : "/logo-light.svg"}
            alt={companyInfo.name}
            className="h-10 md:h-12 w-auto transition-opacity duration-300"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isHashLink = link.href.startsWith('#')
            return isHashLink ? (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleSmoothScroll(e, link.href)}
                className={`text-sm font-medium transition-colors hover:opacity-70 cursor-pointer ${
                  scrolled ? 'text-gray-700' : 'text-white'
                }`}
              >
                {link.label}
              </a>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:opacity-70 ${
                  scrolled ? 'text-gray-700' : 'text-white'
                }`}
              >
                {link.label}
              </Link>
            )
          })}
        </nav>

        <div className="hidden md:flex items-center gap-2">
          <Link
            href="/admin"
            className={`text-xs font-bold px-3 py-2 transition-colors hover:opacity-70 ${scrolled ? 'text-gray-500' : 'text-white/70'}`}
          >
            관리자
          </Link>
          <Link
            href="/application"
            className="flex items-center gap-2 bg-orange-500 text-white px-4 py-2 text-sm font-bold hover:bg-orange-600 transition-colors"
          >
            <Phone size={15} />
            3초만에 견적문의
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className={`md:hidden transition-colors ${scrolled ? 'text-gray-900' : 'text-white'}`}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t shadow-lg">
          {navLinks.map((link) => {
            const isHashLink = link.href.startsWith('#')
            return isHashLink ? (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleSmoothScroll(e, link.href)}
                className="block px-6 py-3 text-gray-700 text-sm font-medium border-b border-gray-100 hover:bg-gray-50 cursor-pointer"
              >
                {link.label}
              </a>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="block px-6 py-3 text-gray-700 text-sm font-medium border-b border-gray-100 hover:bg-gray-50"
              >
                {link.label}
              </Link>
            )
          })}
          <Link
            href="/application"
            className="flex items-center gap-2 px-6 py-4 text-orange-500 font-bold text-sm"
            onClick={() => setMenuOpen(false)}
          >
            <Phone size={15} />
            3초만에 견적문의
          </Link>
        </div>
      )}
    </header>
  )
}

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="mb-3">
              <img src="/logo-light.svg" alt={companyInfo.name} className="h-20" />
            </div>
            <p className="text-sm leading-relaxed">{companyInfo.slogan}</p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-3 text-sm">연락처</h4>
            <p className="text-sm mb-1">대표 : {companyInfo.ceo}</p>
            <p className="text-sm mb-1">전화 : {companyInfo.phone}</p>
            <p className="text-sm mb-1">주소 : {companyInfo.address}</p>
            <p className="text-sm">운영시간 : {companyInfo.businessHours}</p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-3 text-sm">서비스</h4>
            <ul className="text-sm space-y-1">
              <li>건물 완전 철거</li>
              <li>인테리어 철거</li>
              <li>부분 철거</li>
              <li>금속·스크랩 처리</li>
              <li>원상복구</li>
              <li>폐기물 처리</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-6 text-xs text-center">
          © 2024 {companyInfo.name}. All rights reserved.
        </div>
      </div>
    </footer>
  )
}

export function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  )
}
