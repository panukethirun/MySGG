'use client'

import ScrollReveal from './ScrollReveal'
import { useLanguage } from '@/context/LanguageContext'

const irCardKeys = [
  { icon: 'fa-chart-line', titleKey: 'investor.performance.title', descKey: 'investor.performance.desc' },
  { icon: 'fa-file-alt', titleKey: 'investor.annual.title', descKey: 'investor.annual.desc' },
  { icon: 'fa-users', titleKey: 'investor.meeting.title', descKey: 'investor.meeting.desc' },
  { icon: 'fa-hand-holding-usd', titleKey: 'investor.dividend.title', descKey: 'investor.dividend.desc' },
  { icon: 'fa-shield-alt', titleKey: 'investor.governance.title', descKey: 'investor.governance.desc' },
  { icon: 'fa-phone-alt', titleKey: 'investor.irContact.title', descKey: 'investor.irContact.desc' },
]

export default function InvestorRelations() {
  const { t } = useLanguage()

  return (
    <section className="section investor-section" id="investor">
      <div className="container">
        <div className="text-center">
          <ScrollReveal><h2 className="section-title" style={{ color: 'var(--white)' }}>{t('investor.title')}</h2></ScrollReveal>
          <ScrollReveal><p className="section-subtitle">{t('investor.subtitle')}</p></ScrollReveal>
        </div>

        <ScrollReveal>
          <div className="stock-ticker">
            <div className="stock-info">
              <h3>MYSGG <span style={{ color: 'var(--primary)' }}>.BK</span></h3>
              <span>{t('investor.stockExchange')}</span>
            </div>
            <div className="stock-price">
              <div className="price">฿12.50</div>
              <div className="change"><i className="fas fa-caret-up" /> +0.30 (2.46%)</div>
            </div>
          </div>
        </ScrollReveal>

        <div className="ir-grid" style={{ marginTop: 40 }}>
          {irCardKeys.map((card) => (
            <ScrollReveal key={card.titleKey}>
              <div className="ir-card">
                <div className="ir-card-icon"><i className={`fas ${card.icon}`} /></div>
                <h3>{t(card.titleKey)}</h3>
                <p>{t(card.descKey)}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
