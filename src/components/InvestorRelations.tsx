import ScrollReveal from './ScrollReveal'

const irCards = [
  { icon: 'fa-chart-line', title: 'ผลประกอบการ', desc: 'รายงานผลประกอบการรายไตรมาสและรายปี งบการเงิน และการวิเคราะห์ผลการดำเนินงาน' },
  { icon: 'fa-file-alt', title: 'รายงานประจำปี', desc: 'รายงานประจำปี แบบ 56-1 One Report และเอกสารสำคัญสำหรับนักลงทุน' },
  { icon: 'fa-users', title: 'การประชุมผู้ถือหุ้น', desc: 'หนังสือเชิญประชุม มติที่ประชุม และรายงานการประชุมผู้ถือหุ้น' },
  { icon: 'fa-hand-holding-usd', title: 'นโยบายเงินปันผล', desc: 'บริษัทมีนโยบายจ่ายเงินปันผลไม่น้อยกว่า 40% ของกำไรสุทธิหลังหักภาษี' },
  { icon: 'fa-shield-alt', title: 'การกำกับดูแลกิจการ', desc: 'นโยบายการกำกับดูแลกิจการที่ดี จริยธรรมธุรกิจ และการต่อต้านคอร์รัปชัน' },
  { icon: 'fa-phone-alt', title: 'ติดต่อ IR', desc: 'ฝ่ายนักลงทุนสัมพันธ์พร้อมให้ข้อมูลและตอบคำถามนักลงทุนทุกท่าน' },
]

export default function InvestorRelations() {
  return (
    <section className="section investor-section" id="investor">
      <div className="container">
        <div className="text-center">
          <ScrollReveal><h2 className="section-title" style={{ color: 'var(--white)' }}>นักลงทุนสัมพันธ์</h2></ScrollReveal>
          <ScrollReveal><p className="section-subtitle">ข้อมูลสำหรับผู้ถือหุ้นและนักลงทุน</p></ScrollReveal>
        </div>

        <ScrollReveal>
          <div className="stock-ticker">
            <div className="stock-info">
              <h3>MYSGG <span style={{ color: 'var(--primary)' }}>.BK</span></h3>
              <span>ตลาดหลักทรัพย์แห่งประเทศไทย (SET)</span>
            </div>
            <div className="stock-price">
              <div className="price">฿12.50</div>
              <div className="change"><i className="fas fa-caret-up" /> +0.30 (2.46%)</div>
            </div>
          </div>
        </ScrollReveal>

        <div className="ir-grid" style={{ marginTop: 40 }}>
          {irCards.map((card) => (
            <ScrollReveal key={card.title}>
              <div className="ir-card">
                <div className="ir-card-icon"><i className={`fas ${card.icon}`} /></div>
                <h3>{card.title}</h3>
                <p>{card.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
