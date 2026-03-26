import Header      from '@/components/Header'
import Hero        from '@/components/Hero'
import Credibility from '@/components/Credibility'
import Testimonials from '@/components/Testimonials'
import Projects    from '@/components/Projects'
import Services    from '@/components/Services'
import FAQ         from '@/components/FAQ'
import About       from '@/components/About'
import ContactForm from '@/components/ContactForm'
import Footer      from '@/components/Footer'

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Credibility />
        <Projects />
        <Services />
        <Testimonials />
        <FAQ />
        <About />
        <ContactForm />
      </main>
      <Footer />
    </>
  )
}
