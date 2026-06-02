import Navbar from "../components/layout/Navbar"
import Hero from "../components/Hero"
import Services from "../components/services/Services"
import Testimonials from "../components/Testimonials"
import FAQ from "../components/faq/FAQ"
import ContactForm from "../components/contact/ContactForm"
import Footer from "../components/layout/Footer"
import "./styles/app.css"
function Home() {

  return (

    <>

      <Navbar />

      <Hero />

      <Services />

      <Testimonials />

      <FAQ />

      <ContactForm />

      <Footer />

    </>

  )
}

export default Home