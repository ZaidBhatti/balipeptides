import { useEffect } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import TrustBar from './components/TrustBar.jsx'
import Catalog from './components/Catalog.jsx'
import Process from './components/Process.jsx'
import Reviews from './components/Reviews.jsx'
import Disclaimer from './components/Disclaimer.jsx'
import CtaBand from './components/CtaBand.jsx'
import Footer from './components/Footer.jsx'
import WhatsAppFloat from './components/WhatsAppFloat.jsx'
import { RiceTerraceDivider } from './components/BaliMotif.jsx'
import './App.css'

export default function App() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('in')
        })
      },
      { threshold: 0.12 }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <Catalog />
        <RiceTerraceDivider className="terrace-dark" />
        <Process />
        <Reviews />
        <Disclaimer />
        <CtaBand />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  )
}
