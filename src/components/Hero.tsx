'use client'

import { useLanguage } from '@/context/LanguageContext'

export default function Hero() {
  const { t } = useLanguage()

  return (
    <section className="hero" id="home">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h1>Smart <span>Manufacturing</span><br />Solutions</h1>
            <p>{t('hero.desc')}</p>
            <div className="hero-buttons">
              <a href="#products" className="btn btn-primary">
                {t('hero.viewProducts')} <i className="fas fa-arrow-right" style={{ marginLeft: 8 }} />
              </a>
              <a href="#about" className="btn btn-outline">{t('hero.aboutUs')}</a>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-graphic">
              <i className="fas fa-industry" />
              <div className="graphic-text">Smart Factory Solutions<br />by MySGG</div>
              <div className="floating-badge badge-1">
                <i className="fas fa-certificate" /><span>ISO 9001:2015</span>
              </div>
              <div className="floating-badge badge-2">
                <i className="fas fa-leaf" /><span>Eco-Friendly</span>
              </div>
              <div className="floating-badge badge-3">
                <i className="fas fa-award" /><span>Premium Quality</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
