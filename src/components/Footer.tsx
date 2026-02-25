export default function Footer() {
  return (
    <>
      {/* CTA Banner */}
      <section className="cta-banner">
        <div className="container">
          <h2>พร้อมเริ่มต้นโปรเจกต์ใหม่?</h2>
          <p>ปรึกษาทีมงานผู้เชี่ยวชาญของเราได้ตลอด 24 ชั่วโมง</p>
          <a href="#contact" className="btn btn-dark">
            ติดต่อเราวันนี้ <i className="fas fa-arrow-right" style={{ marginLeft: 8 }} />
          </a>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="map-section">
        <div className="map-placeholder">
          <i className="fas fa-map-marked-alt" />
          <p>Google Maps - สำนักงานใหญ่ MySGG</p>
          <p style={{ fontSize: '0.85rem', marginTop: 5, opacity: 0.7 }}>สมุทรปราการ, ประเทศไทย</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <h3>My<span>SGG</span></h3>
              <p>ผู้นำด้านการผลิตและโซลูชันอุตสาหกรรมครบวงจร ด้วยเทคโนโลยีที่ทันสมัยและมาตรฐานระดับสากล</p>
              <div className="footer-social">
                <a href="#"><i className="fab fa-facebook-f" /></a>
                <a href="#"><i className="fab fa-line" /></a>
                <a href="#"><i className="fab fa-youtube" /></a>
                <a href="#"><i className="fab fa-linkedin-in" /></a>
              </div>
            </div>
            <div className="footer-col">
              <h4>เมนูหลัก</h4>
              <a href="#home">หน้าแรก</a>
              <a href="#about">เกี่ยวกับเรา</a>
              <a href="#products">ผลิตภัณฑ์</a>
              <a href="#services">บริการ</a>
            </div>
            <div className="footer-col">
              <h4>นักลงทุน</h4>
              <a href="#investor">นักลงทุนสัมพันธ์</a>
              <a href="#">รายงานประจำปี</a>
              <a href="#">ข้อมูลทางการเงิน</a>
              <a href="#">การกำกับดูแล</a>
            </div>
            <div className="footer-col">
              <h4>ติดต่อ</h4>
              <a href="#contact">ติดต่อเรา</a>
              <a href="#">ร่วมงานกับเรา</a>
              <a href="#">นโยบายความเป็นส่วนตัว</a>
              <a href="#">แผนที่</a>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2026 MySGG Public Company Limited. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </>
  )
}
