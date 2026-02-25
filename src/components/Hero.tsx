export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h1>Smart <span>Manufacturing</span><br />Solutions</h1>
            <p>
              MySGG เป็นผู้นำด้านการผลิตและโซลูชันอุตสาหกรรมครบวงจร
              ด้วยเทคโนโลยีที่ทันสมัยและประสบการณ์กว่า 20 ปี
              เรามุ่งมั่นสร้างสรรค์ผลิตภัณฑ์คุณภาพสูงเพื่อตอบสนองทุกความต้องการของลูกค้า
            </p>
            <div className="hero-buttons">
              <a href="#products" className="btn btn-primary">
                ดูผลิตภัณฑ์ <i className="fas fa-arrow-right" style={{ marginLeft: 8 }} />
              </a>
              <a href="#about" className="btn btn-outline">เกี่ยวกับเรา</a>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-graphic">
              <i className="fas fa-industry" />
              <div className="graphic-text">Smart Factory Solutions<br />by MySGG</div>
              <div className="floating-badge badge-1">
                <i className="fas fa-certificate" /><span>ISO 9001:2015</span>
              </div>
              <div className="floating-badge badge-2">
                <i className="fas fa-leaf" /><span>Eco-Friendly</span>
              </div>
              <div className="floating-badge badge-3">
                <i className="fas fa-award" /><span>Premium Quality</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
