'use client'

import ScrollReveal from './ScrollReveal'
import { useLanguage } from '@/context/LanguageContext'

export default function About() {
  const { t } = useLanguage()

  return (
    <section className="section" id="about">
      <div className="container">
        <div className="about-grid">
          <ScrollReveal>
            <div className="about-image">
              <i className="fas fa-building" />
              <div className="accent-bar" />
            </div>
          </ScrollReveal>
          <ScrollReveal>
            <div className="about-text">
              <h2>{t('about.title')} <span className="text-primary">MySGG</span></h2>
              <p>{t('about.desc1')}</p>
              <p>{t('about.desc2')}</p>
              <div className="about-features">
                <div className="about-feature"><i className="fas fa-check-circle" /> ISO 9001:2015</div>
                <div className="about-feature"><i className="fas fa-check-circle" /> GMP Certified</div>
                <div className="about-feature"><i className="fas fa-check-circle" /> Eco-Friendly</div>
                <div className="about-feature"><i className="fas fa-check-circle" /> R&D Center</div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
