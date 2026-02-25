'use client'

import ScrollReveal from './ScrollReveal'

export default function Contact() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert('ขอบคุณที่ติดต่อเรา! ทีมงาน MySGG จะติดต่อกลับโดยเร็วที่สุด')
    ;(e.target as HTMLFormElement).reset()
  }

  return (
    <section className="section" id="contact">
      <div className="container">
        <div className="text-center">
          <ScrollReveal><h2 className="section-title">ติดต่อเรา</h2></ScrollReveal>
          <ScrollReveal><p className="section-subtitle">เรายินดีให้บริการและตอบทุกคำถามของคุณ</p></ScrollReveal>
        </div>
        <div className="contact-grid">
          <ScrollReveal>
            <div className="contact-info">
              <h2>สำนักงานใหญ่ <span className="text-primary">MySGG</span></h2>
              <p>ติดต่อเราผ่านช่องทางด้านล่าง หรือกรอกแบบฟอร์มเพื่อให้ทีมงานติดต่อกลับ</p>

              <div className="contact-item">
                <div className="contact-item-icon"><i className="fas fa-map-marker-alt" /></div>
                <div className="contact-item-text">
                  <h4>ที่อยู่</h4>
                  <p>189/48-49 หมู่ 3 ถ.เทพารักษ์<br />ต.บางพึ่ง อ.บางบ่อ<br />จ.สมุทรปราการ 10560</p>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-item-icon"><i className="fas fa-phone-alt" /></div>
                <div className="contact-item-text"><h4>โทรศัพท์</h4><p>02-XXX-XXXX</p></div>
              </div>
              <div className="contact-item">
                <div className="contact-item-icon"><i className="fas fa-envelope" /></div>
                <div className="contact-item-text"><h4>อีเมล</h4><p>info@mysgg.co.th</p></div>
              </div>
              <div className="contact-item">
                <div className="contact-item-icon"><i className="fas fa-clock" /></div>
                <div className="contact-item-text"><h4>เวลาทำการ</h4><p>จันทร์ - ศุกร์: 08:30 - 17:30 น.</p></div>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <div className="contact-form">
              <form onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label>ชื่อ-นามสกุล</label>
                    <input type="text" placeholder="กรอกชื่อ-นามสกุล" required />
                  </div>
                  <div className="form-group">
                    <label>บริษัท</label>
                    <input type="text" placeholder="ชื่อบริษัท" />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>อีเมล</label>
                    <input type="email" placeholder="your@email.com" required />
                  </div>
                  <div className="form-group">
                    <label>โทรศัพท์</label>
                    <input type="tel" placeholder="0XX-XXX-XXXX" />
                  </div>
                </div>
                <div className="form-group">
                  <label>หัวข้อ</label>
                  <select defaultValue="">
                    <option value="" disabled>-- เลือกหัวข้อ --</option>
                    <option>สอบถามข้อมูลผลิตภัณฑ์</option>
                    <option>ขอใบเสนอราคา</option>
                    <option>บริการหลังการขาย</option>
                    <option>นักลงทุนสัมพันธ์</option>
                    <option>อื่นๆ</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>ข้อความ</label>
                  <textarea placeholder="รายละเอียดที่ต้องการสอบถาม..." />
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                  ส่งข้อความ <i className="fas fa-paper-plane" style={{ marginLeft: 8 }} />
                </button>
              </form>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
