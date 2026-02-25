import ScrollReveal from './ScrollReveal'

const services = [
  { icon: 'fa-pencil-ruler', title: 'ออกแบบผลิตภัณฑ์', desc: 'ทีมดีไซน์มืออาชีพพร้อมให้คำปรึกษาและออกแบบบรรจุภัณฑ์ที่ตอบโจทย์แบรนด์ของคุณ' },
  { icon: 'fa-flask', title: 'วิจัยและพัฒนา', desc: 'ศูนย์ R&D ที่ทันสมัย พัฒนาวัสดุและเทคโนโลยีใหม่ๆ อย่างต่อเนื่อง' },
  { icon: 'fa-industry', title: 'ผลิตครบวงจร', desc: 'สายการผลิตที่ทันสมัย ควบคุมคุณภาพทุกขั้นตอน พร้อมกำลังผลิตขนาดใหญ่' },
  { icon: 'fa-truck', title: 'จัดส่งทั่วโลก', desc: 'ระบบ Logistics ที่มีประสิทธิภาพ จัดส่งตรงเวลาทั้งในและต่างประเทศ' },
]

export default function Services() {
  return (
    <section className="section" id="services">
      <div className="container">
        <div className="text-center">
          <ScrollReveal><h2 className="section-title">บริการของเรา</h2></ScrollReveal>
          <ScrollReveal><p className="section-subtitle">บริการครบวงจรตั้งแต่การออกแบบจนถึงจัดส่ง</p></ScrollReveal>
        </div>
        <div className="services-grid">
          {services.map((s) => (
            <ScrollReveal key={s.title}>
              <div className="service-card">
                <div className="service-icon"><i className={`fas ${s.icon}`} /></div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
