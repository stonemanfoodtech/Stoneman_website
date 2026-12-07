import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import About from './components/About'
import Services from './components/Services'
import Machinery from './components/Machinery'
import Unit from './components/Unit'
import PanIndia from './components/PanIndia'
import Quality from './components/Quality'
import Industries from './components/Industries'
import Faq from './components/Faq'
import Contact from './components/Contact'
import Footer from './components/Footer'
import FloatingShapes from './components/FloatingShapes'

export default function App() {
  return (
    <>
      <FloatingShapes />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <Marquee />
        <About />
        <Services />
        <Machinery />
        <Unit />
        <PanIndia />
        <Quality />
        <Industries />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
