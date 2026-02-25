'use client'

import { useLanguage } from '@/context/LanguageContext'

export default function Footer() {
  const { t } = useLanguage()

  return (
    <>
      {/* CTA Banner */}
      <section className="cta-banner">
        <div className="container">
          <h2>{t('footer.cta.title')}</h2>
          <p>{t('footer.cta.desc')}</p>
          <a href="#contact" className="btn btn-dark">
            {t('footer.cta.btn')} <i className="fas fa-arrow-right" style={{ marginLeft: 8 }} />
          </a>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="map-section">
        <div className="map-placeholder">
          <i className="fas fa-map-marked-alt" />
          <p>{t('footer.map')}</p>
          <p style={{ fontSize: '0.85rem', marginTop: 5, opacity: 0.7 }}>{t('footer.mapSub')}</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <h3>My<span>SGG</span></h3>
              <p>{t('footer.brand')}</p>
              <div className="footer-social">
                <a href="#"><i className="fab fa-facebook-f" /></a>
                <a href="#"><i className="fab fa-line" /></a>
                <a href="#"><i className="fab fa-youtube" /></a>
                <a href="#"><i className="fab fa-linkedin-in" /></a>
              </div>
            </div>
            <div className="footer-col">
              <h4>{t('footer.mainMenu')}</h4>
              <a href="#home">{t('nav.home')}</a>
              <a href="#about">{t('nav.about')}</a>
              <a href="#products">{t('nav.products')}</a>
              <a href="#services">{t('nav.services')}</a>
            </div>
            <div className="footer-col">
              <h4>{t('footer.investorMenu')}</h4>
              <a href="#investor">{t('footer.irLink')}</a>
              <a href="#">{t('footer.annualReport')}</a>
              <a href="#">{t('footer.financialData')}</a>
              <a href="#">{t('footer.governance')}</a>
            </div>
            <div className="footer-col">
              <h4>{t('footer.contactMenu')}</h4>
              <a href="#contact">{t('nav.contact')}</a>
              <a href="#">{t('footer.careers')}</a>
              <a href="#">{t('footer.privacy')}</a>
              <a href="#">{t('footer.map2')}</a>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2026 MySGG Public Company Limited. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </>
  )
}
