import ScrollReveal from './ScrollReveal'

const newsItems = [
  {
    date: '15 กุมภาพันธ์ 2569',
    title: 'MySGG คว้ารางวัล SET Awards ประจำปี 2568',
    desc: 'บริษัทได้รับรางวัลบริษัทจดทะเบียนดีเด่น จากตลาดหลักทรัพย์แห่งประเทศไทย',
    icon: 'fa-newspaper',
    gradient: 'linear-gradient(135deg, var(--primary), var(--primary-dark))',
  },
  {
    date: '5 กุมภาพันธ์ 2569',
    title: 'เปิดตัวโรงงานแห่งใหม่ รองรับกำลังผลิตเพิ่ม 50%',
    desc: 'MySGG ลงทุนกว่า 500 ล้านบาท ในโรงงานแห่งใหม่พร้อมเทคโนโลยี Smart Factory',
    icon: 'fa-industry',
    gradient: 'linear-gradient(135deg, var(--dark), var(--dark-2))',
  },
  {
    date: '20 มกราคม 2569',
    title: 'เปิดตัวไลน์ผลิตภัณฑ์ Eco-Packaging ใหม่',
    desc: 'บรรจุภัณฑ์รักษ์โลกที่ผลิตจากวัสดุรีไซเคิล 100% ลดคาร์บอนฟุตพริ้นท์อย่างยั่งยืน',
    icon: 'fa-leaf',
    gradient: 'linear-gradient(135deg, #2E7D32, #1B5E20)',
  },
]

export default function News() {
  return (
    <section className="section news-section" id="news">
      <div className="container">
        <div className="text-center">
          <ScrollReveal><h2 className="section-title">ข่าวสารและกิจกรรม</h2></ScrollReveal>
          <ScrollReveal><p className="section-subtitle">ติดตามข่าวสารล่าสุดจาก MySGG</p></ScrollReveal>
        </div>
        <div className="news-grid">
          {newsItems.map((news) => (
            <ScrollReveal key={news.title}>
              <div className="news-card">
                <div className="news-img" style={{ background: news.gradient }}>
                  <i className={`fas ${news.icon}`} />
                </div>
                <div className="news-body">
                  <div className="news-date"><i className="far fa-calendar-alt" /> {news.date}</div>
                  <h3>{news.title}</h3>
                  <p>{news.desc}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
