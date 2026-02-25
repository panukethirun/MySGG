'use client'

import { createContext, useContext, useState, ReactNode } from 'react'

type Lang = 'th' | 'en'

interface LanguageContextType {
  lang: Lang
  setLang: (lang: Lang) => void
  t: (key: string) => string
}

const translations: Record<string, Record<Lang, string>> = {
  // Navbar
  'nav.home': { th: 'หน้าแรก', en: 'Home' },
  'nav.about': { th: 'เกี่ยวกับเรา', en: 'About' },
  'nav.products': { th: 'ผลิตภัณฑ์', en: 'Products' },
  'nav.services': { th: 'บริการ', en: 'Services' },
  'nav.investor': { th: 'นักลงทุน', en: 'Investors' },
  'nav.news': { th: 'ข่าวสาร', en: 'News' },
  'nav.contact': { th: 'ติดต่อเรา', en: 'Contact' },

  // Hero
  'hero.title1': { th: 'Smart', en: 'Smart' },
  'hero.title2': { th: 'Manufacturing', en: 'Manufacturing' },
  'hero.title3': { th: 'Solutions', en: 'Solutions' },
  'hero.desc': {
    th: 'MySGG เป็นผู้นำด้านการผลิตและโซลูชันอุตสาหกรรมครบวงจร ด้วยเทคโนโลยีที่ทันสมัยและประสบการณ์กว่า 20 ปี เรามุ่งมั่นสร้างสรรค์ผลิตภัณฑ์คุณภาพสูงเพื่อตอบสนองทุกความต้องการของลูกค้า',
    en: 'MySGG is a leading manufacturer and comprehensive industrial solutions provider. With cutting-edge technology and over 20 years of experience, we are committed to creating high-quality products to meet all customer needs.',
  },
  'hero.viewProducts': { th: 'ดูผลิตภัณฑ์', en: 'View Products' },
  'hero.aboutUs': { th: 'เกี่ยวกับเรา', en: 'About Us' },
  'hero.graphic': { th: 'Smart Factory Solutions\nby MySGG', en: 'Smart Factory Solutions\nby MySGG' },

  // StatsBar
  'stats.years': { th: 'ปีแห่งประสบการณ์', en: 'Years of Experience' },
  'stats.clients': { th: 'ลูกค้าทั่วโลก', en: 'Global Clients' },
  'stats.products': { th: 'ผลิตภัณฑ์', en: 'Products' },
  'stats.employees': { th: 'พนักงาน', en: 'Employees' },

  // About
  'about.title': { th: 'เกี่ยวกับ', en: 'About' },
  'about.desc1': {
    th: 'MySGG ก่อตั้งขึ้นด้วยวิสัยทัศน์ที่จะเป็นผู้นำด้านอุตสาหกรรมการผลิตที่มีคุณภาพและยั่งยืน บริษัทมุ่งมั่นพัฒนาเทคโนโลยีการผลิตอย่างต่อเนื่อง เพื่อตอบสนองความต้องการของตลาดทั้งในและต่างประเทศ',
    en: 'MySGG was founded with the vision of becoming a leader in quality and sustainable manufacturing. The company is committed to continuously developing production technology to meet the demands of both domestic and international markets.',
  },
  'about.desc2': {
    th: 'เราเชื่อมั่นในพลังของนวัตกรรมและความเป็นเลิศในทุกกระบวนการ จากวัตถุดิบสู่ผลิตภัณฑ์สำเร็จรูป ทุกขั้นตอนผ่านการควบคุมคุณภาพอย่างเข้มงวดตามมาตรฐานสากล',
    en: 'We believe in the power of innovation and excellence in every process. From raw materials to finished products, every step undergoes strict quality control according to international standards.',
  },

  // Products
  'products.title': { th: 'ผลิตภัณฑ์ของเรา', en: 'Our Products' },
  'products.subtitle': { th: 'ผลิตภัณฑ์คุณภาพสูงที่ตอบโจทย์ทุกอุตสาหกรรม', en: 'High-quality products for every industry' },
  'products.viewDetail': { th: 'ดูรายละเอียด', en: 'View Details' },
  'products.food.title': { th: 'บรรจุภัณฑ์อาหาร', en: 'Food Packaging' },
  'products.food.desc': { th: 'บรรจุภัณฑ์สำหรับอุตสาหกรรมอาหารและเครื่องดื่ม ได้มาตรฐาน Food Grade ปลอดภัยต่อผู้บริโภค', en: 'Packaging for food and beverage industries, meeting Food Grade standards, safe for consumers' },
  'products.food.badge': { th: 'ยอดนิยม', en: 'Popular' },
  'products.medical.title': { th: 'บรรจุภัณฑ์การแพทย์', en: 'Medical Packaging' },
  'products.medical.desc': { th: 'บรรจุภัณฑ์สำหรับผลิตภัณฑ์ทางการแพทย์และเวชภัณฑ์ ผ่านมาตรฐาน Cleanroom', en: 'Packaging for medical products and pharmaceuticals, Cleanroom certified' },
  'products.medical.badge': { th: 'ใหม่', en: 'New' },
  'products.consumer.title': { th: 'บรรจุภัณฑ์อุปโภค', en: 'Consumer Packaging' },
  'products.consumer.desc': { th: 'บรรจุภัณฑ์สำหรับสินค้าอุปโภคบริโภค เช่น ผงซักฟอก น้ำยาปรับผ้านุ่ม น้ำยาล้างจาน', en: 'Packaging for consumer goods such as detergent, fabric softener, dish soap' },
  'products.agri.title': { th: 'บรรจุภัณฑ์เกษตร', en: 'Agricultural Packaging' },
  'products.agri.desc': { th: 'บรรจุภัณฑ์สำหรับผลิตภัณฑ์เกษตรกรรม ปุ๋ย เมล็ดพันธุ์ และอาหารสัตว์เลี้ยง', en: 'Packaging for agricultural products, fertilizers, seeds, and pet food' },
  'products.eco.title': { th: 'บรรจุภัณฑ์รักษ์โลก', en: 'Eco Packaging' },
  'products.eco.desc': { th: 'บรรจุภัณฑ์ที่ผลิตจากวัสดุรีไซเคิลและย่อยสลายได้ทางชีวภาพ ลดผลกระทบต่อสิ่งแวดล้อม', en: 'Packaging made from recycled and biodegradable materials, reducing environmental impact' },
  'products.eco.badge': { th: 'Eco', en: 'Eco' },
  'products.custom.title': { th: 'สั่งผลิตพิเศษ', en: 'Custom Orders' },
  'products.custom.desc': { th: 'บริการออกแบบและผลิตบรรจุภัณฑ์ตามความต้องการเฉพาะ พร้อมทีมดีไซน์มืออาชีพ', en: 'Custom packaging design and manufacturing service with a professional design team' },

  // Services
  'services.title': { th: 'บริการของเรา', en: 'Our Services' },
  'services.subtitle': { th: 'บริการครบวงจรตั้งแต่การออกแบบจนถึงจัดส่ง', en: 'End-to-end services from design to delivery' },
  'services.design.title': { th: 'ออกแบบผลิตภัณฑ์', en: 'Product Design' },
  'services.design.desc': { th: 'ทีมดีไซน์มืออาชีพพร้อมให้คำปรึกษาและออกแบบบรรจุภัณฑ์ที่ตอบโจทย์แบรนด์ของคุณ', en: 'Professional design team ready to consult and create packaging that meets your brand needs' },
  'services.rnd.title': { th: 'วิจัยและพัฒนา', en: 'Research & Development' },
  'services.rnd.desc': { th: 'ศูนย์ R&D ที่ทันสมัย พัฒนาวัสดุและเทคโนโลยีใหม่ๆ อย่างต่อเนื่อง', en: 'State-of-the-art R&D center, continuously developing new materials and technologies' },
  'services.production.title': { th: 'ผลิตครบวงจร', en: 'Full Production' },
  'services.production.desc': { th: 'สายการผลิตที่ทันสมัย ควบคุมคุณภาพทุกขั้นตอน พร้อมกำลังผลิตขนาดใหญ่', en: 'Modern production lines with quality control at every step, large-scale capacity' },
  'services.logistics.title': { th: 'จัดส่งทั่วโลก', en: 'Global Delivery' },
  'services.logistics.desc': { th: 'ระบบ Logistics ที่มีประสิทธิภาพ จัดส่งตรงเวลาทั้งในและต่างประเทศ', en: 'Efficient logistics system with on-time delivery both domestically and internationally' },

  // Investor Relations
  'investor.title': { th: 'นักลงทุนสัมพันธ์', en: 'Investor Relations' },
  'investor.subtitle': { th: 'ข้อมูลสำหรับผู้ถือหุ้นและนักลงทุน', en: 'Information for shareholders and investors' },
  'investor.stockExchange': { th: 'ตลาดหลักทรัพย์แห่งประเทศไทย (SET)', en: 'Stock Exchange of Thailand (SET)' },
  'investor.performance.title': { th: 'ผลประกอบการ', en: 'Financial Performance' },
  'investor.performance.desc': { th: 'รายงานผลประกอบการรายไตรมาสและรายปี งบการเงิน และการวิเคราะห์ผลการดำเนินงาน', en: 'Quarterly and annual performance reports, financial statements, and operational analysis' },
  'investor.annual.title': { th: 'รายงานประจำปี', en: 'Annual Report' },
  'investor.annual.desc': { th: 'รายงานประจำปี แบบ 56-1 One Report และเอกสารสำคัญสำหรับนักลงทุน', en: 'Annual report, 56-1 One Report, and important documents for investors' },
  'investor.meeting.title': { th: 'การประชุมผู้ถือหุ้น', en: 'Shareholder Meetings' },
  'investor.meeting.desc': { th: 'หนังสือเชิญประชุม มติที่ประชุม และรายงานการประชุมผู้ถือหุ้น', en: 'Meeting invitations, resolutions, and shareholder meeting reports' },
  'investor.dividend.title': { th: 'นโยบายเงินปันผล', en: 'Dividend Policy' },
  'investor.dividend.desc': { th: 'บริษัทมีนโยบายจ่ายเงินปันผลไม่น้อยกว่า 40% ของกำไรสุทธิหลังหักภาษี', en: 'The company has a policy to pay dividends of no less than 40% of net profit after tax' },
  'investor.governance.title': { th: 'การกำกับดูแลกิจการ', en: 'Corporate Governance' },
  'investor.governance.desc': { th: 'นโยบายการกำกับดูแลกิจการที่ดี จริยธรรมธุรกิจ และการต่อต้านคอร์รัปชัน', en: 'Good corporate governance policy, business ethics, and anti-corruption' },
  'investor.irContact.title': { th: 'ติดต่อ IR', en: 'Contact IR' },
  'investor.irContact.desc': { th: 'ฝ่ายนักลงทุนสัมพันธ์พร้อมให้ข้อมูลและตอบคำถามนักลงทุนทุกท่าน', en: 'Investor relations team ready to provide information and answer all investor inquiries' },

  // News
  'news.title': { th: 'ข่าวสารและกิจกรรม', en: 'News & Events' },
  'news.subtitle': { th: 'ติดตามข่าวสารล่าสุดจาก MySGG', en: 'Follow the latest news from MySGG' },
  'news.item1.date': { th: '15 กุมภาพันธ์ 2569', en: '15 February 2026' },
  'news.item1.title': { th: 'MySGG คว้ารางวัล SET Awards ประจำปี 2568', en: 'MySGG Wins SET Awards 2025' },
  'news.item1.desc': { th: 'บริษัทได้รับรางวัลบริษัทจดทะเบียนดีเด่น จากตลาดหลักทรัพย์แห่งประเทศไทย', en: 'The company received the Outstanding Listed Company Award from the Stock Exchange of Thailand' },
  'news.item2.date': { th: '5 กุมภาพันธ์ 2569', en: '5 February 2026' },
  'news.item2.title': { th: 'เปิดตัวโรงงานแห่งใหม่ รองรับกำลังผลิตเพิ่ม 50%', en: 'New Factory Launch, 50% Production Capacity Increase' },
  'news.item2.desc': { th: 'MySGG ลงทุนกว่า 500 ล้านบาท ในโรงงานแห่งใหม่พร้อมเทคโนโลยี Smart Factory', en: 'MySGG invested over 500 million baht in a new factory with Smart Factory technology' },
  'news.item3.date': { th: '20 มกราคม 2569', en: '20 January 2026' },
  'news.item3.title': { th: 'เปิดตัวไลน์ผลิตภัณฑ์ Eco-Packaging ใหม่', en: 'New Eco-Packaging Product Line Launch' },
  'news.item3.desc': { th: 'บรรจุภัณฑ์รักษ์โลกที่ผลิตจากวัสดุรีไซเคิล 100% ลดคาร์บอนฟุตพริ้นท์อย่างยั่งยืน', en: 'Eco-friendly packaging made from 100% recycled materials, sustainably reducing carbon footprint' },

  // Contact
  'contact.title': { th: 'ติดต่อเรา', en: 'Contact Us' },
  'contact.subtitle': { th: 'เรายินดีให้บริการและตอบทุกคำถามของคุณ', en: 'We are happy to serve and answer all your questions' },
  'contact.hqTitle': { th: 'สำนักงานใหญ่', en: 'Head Office' },
  'contact.hqDesc': { th: 'ติดต่อเราผ่านช่องทางด้านล่าง หรือกรอกแบบฟอร์มเพื่อให้ทีมงานติดต่อกลับ', en: 'Contact us through the channels below, or fill out the form for our team to get back to you' },
  'contact.address': { th: 'ที่อยู่', en: 'Address' },
  'contact.addressValue': {
    th: '189/48-49 หมู่ 3 ถ.เทพารักษ์\nต.บางพึ่ง อ.บางบ่อ\nจ.สมุทรปราการ 10560',
    en: '189/48-49 Moo 3, Theparak Rd.\nBang Phueng, Bang Bo\nSamut Prakan 10560, Thailand',
  },
  'contact.phone': { th: 'โทรศัพท์', en: 'Phone' },
  'contact.email': { th: 'อีเมล', en: 'Email' },
  'contact.hours': { th: 'เวลาทำการ', en: 'Business Hours' },
  'contact.hoursValue': { th: 'จันทร์ - ศุกร์: 08:30 - 17:30 น.', en: 'Mon - Fri: 08:30 - 17:30' },
  'contact.form.name': { th: 'ชื่อ-นามสกุล', en: 'Full Name' },
  'contact.form.namePlaceholder': { th: 'กรอกชื่อ-นามสกุล', en: 'Enter your full name' },
  'contact.form.company': { th: 'บริษัท', en: 'Company' },
  'contact.form.companyPlaceholder': { th: 'ชื่อบริษัท', en: 'Company name' },
  'contact.form.email': { th: 'อีเมล', en: 'Email' },
  'contact.form.phone': { th: 'โทรศัพท์', en: 'Phone' },
  'contact.form.phonePlaceholder': { th: '0XX-XXX-XXXX', en: '0XX-XXX-XXXX' },
  'contact.form.subject': { th: 'หัวข้อ', en: 'Subject' },
  'contact.form.subjectDefault': { th: '-- เลือกหัวข้อ --', en: '-- Select subject --' },
  'contact.form.subjectProduct': { th: 'สอบถามข้อมูลผลิตภัณฑ์', en: 'Product Inquiry' },
  'contact.form.subjectQuote': { th: 'ขอใบเสนอราคา', en: 'Request a Quote' },
  'contact.form.subjectAfterSales': { th: 'บริการหลังการขาย', en: 'After-sales Service' },
  'contact.form.subjectIR': { th: 'นักลงทุนสัมพันธ์', en: 'Investor Relations' },
  'contact.form.subjectOther': { th: 'อื่นๆ', en: 'Other' },
  'contact.form.message': { th: 'ข้อความ', en: 'Message' },
  'contact.form.messagePlaceholder': { th: 'รายละเอียดที่ต้องการสอบถาม...', en: 'Details of your inquiry...' },
  'contact.form.submit': { th: 'ส่งข้อความ', en: 'Send Message' },
  'contact.form.successAlert': { th: 'ขอบคุณที่ติดต่อเรา! ทีมงาน MySGG จะติดต่อกลับโดยเร็วที่สุด', en: 'Thank you for contacting us! The MySGG team will get back to you as soon as possible.' },

  // Footer
  'footer.cta.title': { th: 'พร้อมเริ่มต้นโปรเจกต์ใหม่?', en: 'Ready to start a new project?' },
  'footer.cta.desc': { th: 'ปรึกษาทีมงานผู้เชี่ยวชาญของเราได้ตลอด 24 ชั่วโมง', en: 'Consult our expert team 24/7' },
  'footer.cta.btn': { th: 'ติดต่อเราวันนี้', en: 'Contact Us Today' },
  'footer.map': { th: 'Google Maps - สำนักงานใหญ่ MySGG', en: 'Google Maps - MySGG Head Office' },
  'footer.mapSub': { th: 'สมุทรปราการ, ประเทศไทย', en: 'Samut Prakan, Thailand' },
  'footer.brand': {
    th: 'ผู้นำด้านการผลิตและโซลูชันอุตสาหกรรมครบวงจร ด้วยเทคโนโลยีที่ทันสมัยและมาตรฐานระดับสากล',
    en: 'A leading manufacturer and comprehensive industrial solutions provider with cutting-edge technology and international standards.',
  },
  'footer.mainMenu': { th: 'เมนูหลัก', en: 'Main Menu' },
  'footer.investorMenu': { th: 'นักลงทุน', en: 'Investors' },
  'footer.contactMenu': { th: 'ติดต่อ', en: 'Contact' },
  'footer.annualReport': { th: 'รายงานประจำปี', en: 'Annual Report' },
  'footer.financialData': { th: 'ข้อมูลทางการเงิน', en: 'Financial Data' },
  'footer.governance': { th: 'การกำกับดูแล', en: 'Governance' },
  'footer.careers': { th: 'ร่วมงานกับเรา', en: 'Careers' },
  'footer.privacy': { th: 'นโยบายความเป็นส่วนตัว', en: 'Privacy Policy' },
  'footer.map2': { th: 'แผนที่', en: 'Map' },
  'footer.irLink': { th: 'นักลงทุนสัมพันธ์', en: 'Investor Relations' },
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>('th')

  const t = (key: string): string => {
    return translations[key]?.[lang] || key
  }

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) throw new Error('useLanguage must be used within LanguageProvider')
  return context
}
