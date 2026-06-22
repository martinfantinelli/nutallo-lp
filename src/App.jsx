import { BrowserRouter, Routes, Route } from 'react-router-dom'
import SmoothScroll  from './components/SmoothScroll'
import Navbar        from './components/Navbar'
import Hero          from './components/Hero'
import CredStrip     from './components/CredStrip'
import Manifesto     from './components/Manifesto'
import Services      from './components/Services'
import Proof         from './components/Proof'
import About         from './components/About'
import Stats         from './components/Stats'
import CTA           from './components/CTA'
import Contact       from './components/Contact'
import Footer        from './components/Footer'
import WhatsAppFloat from './components/WhatsAppFloat'
import ServicePage   from './pages/ServicePage'

function Home() {
  return (
    <main className="shell">
      <Navbar />
      <Hero />
      <CredStrip />
      <Manifesto />
      <Services />
      <Proof />
      <About />
      <Stats />
      <CTA />
      <Contact />
      <Footer />
      <WhatsAppFloat />
    </main>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <SmoothScroll />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/servicos/:slug" element={<ServicePage />} />
      </Routes>
    </BrowserRouter>
  )
}
