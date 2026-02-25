import ScrollReveal from './ScrollReveal'

const products = [
  { icon: 'fa-box-open', title: 'บรรจุภัณฑ์อาหาร', desc: 'บรรจุภัณฑ์สำหรับอุตสาหกรรมอาหารและเครื่องดื่ม ได้มาตรฐาน Food Grade ปลอดภัยต่อผู้บริโภค', badge: 'ยอดนิยม' },
  { icon: 'fa-prescription-bottle', title: 'บรรจุภัณฑ์การแพทย์', desc: 'บรรจุภัณฑ์สำหรับผลิตภัณฑ์ทางการแพทย์และเวชภัณฑ์ ผ่านมาตรฐาน Cleanroom', badge: 'ใหม่' },
  { icon: 'fa-spray-can', title: 'บรรจุภัณฑ์อุปโภค', desc: 'บรรจุภัณฑ์สำหรับสินค้าอุปโภคบริโภค เช่น ผงซักฟอก น้ำยาปรับผ้านุ่ม น้ำยาล้างจาน' },
  { icon: 'fa-seedling', title: 'บรรจุภัณฑ์เกษตร', desc: 'บรรจุภัณฑ์สำหรับผลิตภัณฑ์เกษตรกรรม ปุ๋ย เมล็ดพันธุ์ และอาหารสัตว์เลี้ยง' },
  { icon: 'fa-recycle', title: 'บรรจุภัณฑ์รักษ์โลก', desc: 'บรรจุภัณฑ์ที่ผลิตจากวัสดุรีไซเคิลและย่อยสลายได้ทางชีวภาพ ลดผลกระทบต่อสิ่งแวดล้อม', badge: 'Eco' },
  { icon: 'fa-cogs', title: 'สั่งผลิตพิเศษ', desc: 'บริการออกแบบและผลิตบรรจุภัณฑ์ตามความต้องการเฉพาะ พร้อมทีมดีไซน์มืออาชีพ' },
]

export default function Products() {
  return (
    <section className="section products-section" id="products">
      <div className="container">
        <div className="text-center">
          <ScrollReveal><h2 className="section-title">ผลิตภัณฑ์ของเรา</h2></ScrollReveal>
          <ScrollReveal><p className="section-subtitle">ผลิตภัณฑ์คุณภาพสูงที่ตอบโจทย์ทุกอุตสาหกรรม</p></ScrollReveal>
        </div>
        <div className="products-grid">
          {products.map((p) => (
            <ScrollReveal key={p.title}>
              <div className="product-card">
                <div className="product-card-img">
                  <i className={`fas ${p.icon}`} />
                  {p.badge && <span className="product-badge">{p.badge}</span>}
                </div>
                <div className="product-card-body">
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>
                  <a href="#" className="product-link">ดูรายละเอียด <i className="fas fa-arrow-right" /></a>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
