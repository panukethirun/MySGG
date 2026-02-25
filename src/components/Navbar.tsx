'use client'

import { useState, useEffect } from 'react'

const navLinks = [
  { href: '#home', label: 'หน้าแรก' },
  { href: '#about', label: 'เกี่ยวกับเรา' },
  { href: '#products', label: 'ผลิตภัณฑ์' },
  { href: '#services', label: 'บริการ' },
  { href: '#investor', label: 'นักลงทุน' },
  { href: '#news', label: 'ข่าวสาร' },
  { href: '#contact', label: 'ติดต่อเรา' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)

      const sections = document.querySelectorAll('section[id]')
      let current = 'home'
      sections.forEach((section) => {
        const el = section as HTMLElement
        if (window.scrollY >= el.offsetTop - 100) {
          current = el.getAttribute('id') || 'home'
        }
      })
      setActiveSection(current)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTo = (href: string) => {
    setMenuOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
      <div className="nav-container">
        <a href="#home" className="nav-logo" onClick={(e) => { e.preventDefault(); scrollTo('#home') }}>
          <div className="logo-icon"><i className="fas fa-bolt" /></div>
          My<span className="text-primary">SGG</span>
        </a>

        <div className="nav-links">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={activeSection === link.href.slice(1) ? 'active' : ''}
              onClick={(e) => { e.preventDefault(); scrollTo(link.href) }}
            >
              {link.label}
            </a>
          ))}
          <div className="nav-lang">
            <a href="#" className="active">TH</a>
            <a href="#">EN</a>
          </div>
        </div>

        <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          <span /><span /><span />
        </div>
      </div>

      <div className={`mobile-menu${menuOpen ? ' active' : ''}`}>
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={(e) => { e.preventDefault(); scrollTo(link.href) }}
          >
            {link.label}
          </a>
        ))}
      </div>
    </nav>
  )
}
