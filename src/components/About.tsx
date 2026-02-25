import ScrollReveal from './ScrollReveal'

export default function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <div className="about-grid">
          <ScrollReveal>
            <div className="about-image">
              <i className="fas fa-building" />
              <div className="accent-bar" />
            </div>
          </ScrollReveal>
          <ScrollReveal>
            <div className="about-text">
              <h2>เกี่ยวกับ <span className="text-primary">MySGG</span></h2>
              <p>
                MySGG ก่อตั้งขึ้นด้วยวิสัยทัศน์ที่จะเป็นผู้นำด้านอุตสาหกรรมการผลิตที่มีคุณภาพและยั่งยืน
                บริษัทมุ่งมั่นพัฒนาเทคโนโลยีการผลิตอย่างต่อเนื่อง เพื่อตอบสนองความต้องการของตลาดทั้งในและต่างประเทศ
              </p>
              <p>
                เราเชื่อมั่นในพลังของนวัตกรรมและความเป็นเลิศในทุกกระบวนการ
                จากวัตถุดิบสู่ผลิตภัณฑ์สำเร็จรูป ทุกขั้นตอนผ่านการควบคุมคุณภาพอย่างเข้มงวดตามมาตรฐานสากล
              </p>
              <div className="about-features">
                <div className="about-feature"><i className="fas fa-check-circle" /> ISO 9001:2015</div>
                <div className="about-feature"><i className="fas fa-check-circle" /> GMP Certified</div>
                <div className="about-feature"><i className="fas fa-check-circle" /> Eco-Friendly</div>
                <div className="about-feature"><i className="fas fa-check-circle" /> R&D Center</div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
