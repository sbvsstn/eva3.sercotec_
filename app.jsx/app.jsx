import { useState } from "react"

import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import Services from "./components/Services"
import Testimonials from "./components/Testimonials"
import FAQ from "./components/FAQ"
import ContactForm from "./components/ContactForm"
import Footer from "./components/Footer"

function App() {

  const [darkMode, setDarkMode] = useState(false)

  const toggleDarkMode = () => {

    setDarkMode(!darkMode)
  }

  return (

    <div className={darkMode ? "dark-mode" : ""}>

      <Navbar toggleDarkMode={toggleDarkMode} />

      <Hero />

      <Services />

      <Testimonials />

      <FAQ />

      <ContactForm />

      <Footer />

    </div>
  )
}

export default App