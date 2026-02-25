'use client'

import ScrollReveal from './ScrollReveal'
import { useLanguage } from '@/context/LanguageContext'

const serviceKeys = [
  { icon: 'fa-pencil-ruler', titleKey: 'services.design.title', descKey: 'services.design.desc' },
  { icon: 'fa-flask', titleKey: 'services.rnd.title', descKey: 'services.rnd.desc' },
  { icon: 'fa-industry', titleKey: 'services.production.title', descKey: 'services.production.desc' },
  { icon: 'fa-truck', titleKey: 'services.logistics.title', descKey: 'services.logistics.desc' },
]

export default function Services() {
  const { t } = useLanguage()

  return (
    <section className="section" id="services">
      <div className="container">
        <div className="text-center">
          <ScrollReveal><h2 className="section-title">{t('services.title')}</h2></ScrollReveal>
          <ScrollReveal><p className="section-subtitle">{t('services.subtitle')}</p></ScrollReveal>
        </div>
        <div className="services-grid">
          {serviceKeys.map((s) => (
            <ScrollReveal key={s.titleKey}>
              <div className="service-card">
                <div className="service-icon"><i className={`fas ${s.icon}`} /></div>
                <h3>{t(s.titleKey)}</h3>
                <p>{t(s.descKey)}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
