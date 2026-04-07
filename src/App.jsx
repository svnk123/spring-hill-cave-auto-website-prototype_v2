import Navbar   from './components/Navbar'
import Hero     from './components/Hero'
import Services from './components/Services'
import About    from './components/About'
import Gallery  from './components/Gallery'
import Reviews  from './components/Reviews'
import FAQ      from './components/FAQ'
import Contact  from './components/Contact'
import Footer   from './components/Footer'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <About />
        <Gallery />
        <Reviews />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
