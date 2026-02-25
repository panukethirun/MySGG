'use client'

import ScrollReveal from './ScrollReveal'
import { useLanguage } from '@/context/LanguageContext'

const newsKeys = [
  {
    dateKey: 'news.item1.date',
    titleKey: 'news.item1.title',
    descKey: 'news.item1.desc',
    icon: 'fa-newspaper',
    gradient: 'linear-gradient(135deg, var(--primary), var(--primary-dark))',
  },
  {
    dateKey: 'news.item2.date',
    titleKey: 'news.item2.title',
    descKey: 'news.item2.desc',
    icon: 'fa-industry',
    gradient: 'linear-gradient(135deg, var(--dark), var(--dark-2))',
  },
  {
    dateKey: 'news.item3.date',
    titleKey: 'news.item3.title',
    descKey: 'news.item3.desc',
    icon: 'fa-leaf',
    gradient: 'linear-gradient(135deg, #2E7D32, #1B5E20)',
  },
]

export default function News() {
  const { t } = useLanguage()

  return (
    <section className="section news-section" id="news">
      <div className="container">
        <div className="text-center">
          <ScrollReveal><h2 className="section-title">{t('news.title')}</h2></ScrollReveal>
          <ScrollReveal><p className="section-subtitle">{t('news.subtitle')}</p></ScrollReveal>
        </div>
        <div className="news-grid">
          {newsKeys.map((news) => (
            <ScrollReveal key={news.titleKey}>
              <div className="news-card">
                <div className="news-img" style={{ background: news.gradient }}>
                  <i className={`fas ${news.icon}`} />
                </div>
                <div className="news-body">
                  <div className="news-date"><i className="far fa-calendar-alt" /> {t(news.dateKey)}</div>
                  <h3>{t(news.titleKey)}</h3>
                  <p>{t(news.descKey)}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
