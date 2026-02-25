'use client'

import { useEffect, useRef, useState } from 'react'
import { useLanguage } from '@/context/LanguageContext'

function useCountUp(target: number, shouldStart: boolean) {
  const [value, setValue] = useState(0)
  useEffect(() => {
    if (!shouldStart) return
    let current = 0
    const increment = target / 60
    const timer = setInterval(() => {
      current += increment
      if (current >= target) { current = target; clearInterval(timer) }
      setValue(Math.floor(current))
    }, 25)
    return () => clearInterval(timer)
  }, [target, shouldStart])
  return value
}

export default function StatsBar() {
  const { t } = useLanguage()
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.3 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  const stat1 = useCountUp(20, visible)
  const stat2 = useCountUp(500, visible)
  const stat3 = useCountUp(150, visible)
  const stat4 = useCountUp(1200, visible)

  return (
    <section className="stats-bar" ref={ref}>
      <div className="container">
        <div className="stats-grid">
          <div className="stat-item"><h3>{stat1.toLocaleString()}+</h3><p>{t('stats.years')}</p></div>
          <div className="stat-item"><h3>{stat2.toLocaleString()}+</h3><p>{t('stats.clients')}</p></div>
          <div className="stat-item"><h3>{stat3.toLocaleString()}+</h3><p>{t('stats.products')}</p></div>
          <div className="stat-item"><h3>{stat4.toLocaleString()}+</h3><p>{t('stats.employees')}</p></div>
        </div>
      </div>
    </section>
  )
}
