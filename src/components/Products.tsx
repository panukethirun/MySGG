'use client'

import ScrollReveal from './ScrollReveal'
import { useLanguage } from '@/context/LanguageContext'

const productKeys = [
  { icon: 'fa-box-open', titleKey: 'products.food.title', descKey: 'products.food.desc', badgeKey: 'products.food.badge' },
  { icon: 'fa-prescription-bottle', titleKey: 'products.medical.title', descKey: 'products.medical.desc', badgeKey: 'products.medical.badge' },
  { icon: 'fa-spray-can', titleKey: 'products.consumer.title', descKey: 'products.consumer.desc' },
  { icon: 'fa-seedling', titleKey: 'products.agri.title', descKey: 'products.agri.desc' },
  { icon: 'fa-recycle', titleKey: 'products.eco.title', descKey: 'products.eco.desc', badgeKey: 'products.eco.badge' },
  { icon: 'fa-cogs', titleKey: 'products.custom.title', descKey: 'products.custom.desc' },
]

export default function Products() {
  const { t } = useLanguage()

  return (
    <section className="section products-section" id="products">
      <div className="container">
        <div className="text-center">
          <ScrollReveal><h2 className="section-title">{t('products.title')}</h2></ScrollReveal>
          <ScrollReveal><p className="section-subtitle">{t('products.subtitle')}</p></ScrollReveal>
        </div>
        <div className="products-grid">
          {productKeys.map((p) => (
            <ScrollReveal key={p.titleKey}>
              <div className="product-card">
                <div className="product-card-img">
                  <i className={`fas ${p.icon}`} />
                  {p.badgeKey && <span className="product-badge">{t(p.badgeKey)}</span>}
                </div>
                <div className="product-card-body">
                  <h3>{t(p.titleKey)}</h3>
                  <p>{t(p.descKey)}</p>
                  <a href="#" className="product-link">{t('products.viewDetail')} <i className="fas fa-arrow-right" /></a>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
