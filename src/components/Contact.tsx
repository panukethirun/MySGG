'use client'

import ScrollReveal from './ScrollReveal'
import { useLanguage } from '@/context/LanguageContext'

export default function Contact() {
  const { t } = useLanguage()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert(t('contact.form.successAlert'))
    ;(e.target as HTMLFormElement).reset()
  }

  return (
    <section className="section" id="contact">
      <div className="container">
        <div className="text-center">
          <ScrollReveal><h2 className="section-title">{t('contact.title')}</h2></ScrollReveal>
          <ScrollReveal><p className="section-subtitle">{t('contact.subtitle')}</p></ScrollReveal>
        </div>
        <div className="contact-grid">
          <ScrollReveal>
            <div className="contact-info">
              <h2>{t('contact.hqTitle')} <span className="text-primary">MySGG</span></h2>
              <p>{t('contact.hqDesc')}</p>

              <div className="contact-item">
                <div className="contact-item-icon"><i className="fas fa-map-marker-alt" /></div>
                <div className="contact-item-text">
                  <h4>{t('contact.address')}</h4>
                  <p>{t('contact.addressValue').split('\n').map((line, i) => (
                    <span key={i}>{line}{i < 2 && <br />}</span>
                  ))}</p>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-item-icon"><i className="fas fa-phone-alt" /></div>
                <div className="contact-item-text"><h4>{t('contact.phone')}</h4><p>02-XXX-XXXX</p></div>
              </div>
              <div className="contact-item">
                <div className="contact-item-icon"><i className="fas fa-envelope" /></div>
                <div className="contact-item-text"><h4>{t('contact.email')}</h4><p>info@mysgg.co.th</p></div>
              </div>
              <div className="contact-item">
                <div className="contact-item-icon"><i className="fas fa-clock" /></div>
                <div className="contact-item-text"><h4>{t('contact.hours')}</h4><p>{t('contact.hoursValue')}</p></div>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <div className="contact-form">
              <form onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label>{t('contact.form.name')}</label>
                    <input type="text" placeholder={t('contact.form.namePlaceholder')} required />
                  </div>
                  <div className="form-group">
                    <label>{t('contact.form.company')}</label>
                    <input type="text" placeholder={t('contact.form.companyPlaceholder')} />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>{t('contact.form.email')}</label>
                    <input type="email" placeholder="your@email.com" required />
                  </div>
                  <div className="form-group">
                    <label>{t('contact.form.phone')}</label>
                    <input type="tel" placeholder={t('contact.form.phonePlaceholder')} />
                  </div>
                </div>
                <div className="form-group">
                  <label>{t('contact.form.subject')}</label>
                  <select defaultValue="">
                    <option value="" disabled>{t('contact.form.subjectDefault')}</option>
                    <option>{t('contact.form.subjectProduct')}</option>
                    <option>{t('contact.form.subjectQuote')}</option>
                    <option>{t('contact.form.subjectAfterSales')}</option>
                    <option>{t('contact.form.subjectIR')}</option>
                    <option>{t('contact.form.subjectOther')}</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>{t('contact.form.message')}</label>
                  <textarea placeholder={t('contact.form.messagePlaceholder')} />
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                  {t('contact.form.submit')} <i className="fas fa-paper-plane" style={{ marginLeft: 8 }} />
                </button>
              </form>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
