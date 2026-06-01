import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar        from './components/Navbar'
import Hero          from './components/Hero'
import Ticker        from './components/Ticker'
import Services      from './components/Services'
import About         from './components/About'
import Stats         from './components/Stats'
import CTA           from './components/CTA'
import Contact       from './components/Contact'
import Footer        from './components/Footer'
import WhatsAppFloat from './components/WhatsAppFloat'
import ServicePage   from './pages/ServicePage'

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Ticker />
      <Services />
      <About />
      <Stats />
      <CTA />
      <Contact />
      <Footer />
      <WhatsAppFloat />
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/servicos/:slug" element={<ServicePage />} />
      </Routes>
    </BrowserRouter>
  )
}
