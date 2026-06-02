import Navbar from "../components/navbar";
import Hero from "../components/hero";
import Services from "../components/services";
import Testimonials from "../components/testimonials";
import FAQ from "../components/faq";
import ContactForm from "../components/contactform";
import About from "../components/about";
import Footer from "../components/footer";

import "../styles/app.css";

function Home({ toggleDarkMode }) {

  return (

    <>

<Navbar toggleDarkMode={toggleDarkMode} />

<Hero />

<About />

<Services />

<Testimonials />

<FAQ />

<ContactForm />

<Footer />

    </>

  )
}

export default Home;