'use client'

import { useState, useEffect } from 'react'
import { useLanguage } from '@/context/LanguageContext'

export default function Navbar() {
  const { lang, setLang, t } = useLanguage()
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [menuOpen, setMenuOpen] = useState(false)

  const navLinks = [
    { href: '#home', labelKey: 'nav.home' },
    { href: '#about', labelKey: 'nav.about' },
    { href: '#products', labelKey: 'nav.products' },
    { href: '#services', labelKey: 'nav.services' },
    { href: '#investor', labelKey: 'nav.investor' },
    { href: '#news', labelKey: 'nav.news' },
    { href: '#contact', labelKey: 'nav.contact' },
  ]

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
              {t(link.labelKey)}
            </a>
          ))}
          <div className="nav-lang">
            <a
              href="#"
              className={lang === 'th' ? 'active' : ''}
              onClick={(e) => { e.preventDefault(); setLang('th') }}
            >
              TH
            </a>
            <a
              href="#"
              className={lang === 'en' ? 'active' : ''}
              onClick={(e) => { e.preventDefault(); setLang('en') }}
            >
              EN
            </a>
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
            {t(link.labelKey)}
          </a>
        ))}
        <div className="nav-lang" style={{ display: 'flex', justifyContent: 'center', gap: 12, marginTop: 12 }}>
          <a
            href="#"
            className={lang === 'th' ? 'active' : ''}
            onClick={(e) => { e.preventDefault(); setLang('th'); setMenuOpen(false) }}
          >
            TH
          </a>
          <a
            href="#"
            className={lang === 'en' ? 'active' : ''}
            onClick={(e) => { e.preventDefault(); setLang('en'); setMenuOpen(false) }}
          >
            EN
          </a>
        </div>
      </div>
    </nav>
  )
}
