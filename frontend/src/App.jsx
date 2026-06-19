import Nav, { MobileMenu, useMobileMenu } from './components/layout/Nav'
import Footer from './components/layout/Footer'
import StickyCTA from './components/layout/StickyCTA'
import WhatsAppButton from './components/layout/WhatsAppButton'
import Hero from './components/sections/Hero'
import Problem from './components/sections/Problem'
import About from './components/sections/About'
import Science from './components/sections/Science'
import Products from './components/sections/Products'
import Doctors from './components/sections/Doctors'
import WhyDifferent from './components/sections/WhyDifferent'
import PatientJourney from './components/sections/PatientJourney'
import Education from './components/sections/Education'
import Testimonials from './components/sections/Testimonials'
import ConsultCTA from './components/sections/ConsultCTA'

export default function App() {
  const { open, toggle, close } = useMobileMenu()

  return (
    <>
      <Nav onMobileMenuToggle={toggle} />
      <MobileMenu open={open} onClose={close} />
      <Hero />
      <Problem />
      <About />
      <Science />
      <Products />
      <Doctors />
      <WhyDifferent />
      <PatientJourney />
      <Education />
      <Testimonials />
      <ConsultCTA />
      <Footer />
      <StickyCTA />
      <WhatsAppButton />
    </>
  )
}
