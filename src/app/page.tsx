'use client'

import { LanguageProvider } from '@/context/LanguageContext'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import StatsBar from '@/components/StatsBar'
import About from '@/components/About'
import Products from '@/components/Products'
import Services from '@/components/Services'
import InvestorRelations from '@/components/InvestorRelations'
import News from '@/components/News'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import BackToTop from '@/components/BackToTop'

export default function Home() {
  return (
    <LanguageProvider>
      <Navbar />
      <Hero />
      <StatsBar />
      <About />
      <Products />
      <Services />
      <InvestorRelations />
      <News />
      <Contact />
      <Footer />
      <BackToTop />
    </LanguageProvider>
  )
}
