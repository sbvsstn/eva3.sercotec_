import { useEffect, useState } from "react"
import ServiceCard from "./servicecard"


function Services() {

  const [services, setServices] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {

   fetch("http://localhost:3001/services")

      .then(response => response.json())

      .then(data => {

        setServices(data)
        setLoading(false)

      })

  }, [])

 if (loading) {

  return <p>Cargando servicios...</p>
}

  return (

   <section
  id="servicios"
  className="container py-5"
>
  <div className="text-center mb-5">

  <h2 className="display-5 fw-bold">

    Nuestros Servicios

  </h2>

  <p className="text-secondary mt-3">

    Soluciones empresariales para impulsar
    el crecimiento de emprendedores y PYMES.

  </p>

</div>

<div className="row g-4">

  {
    services.map(service => (

      <div
        className="col-12 col-sm-6 col-lg-4"
        key={service.id}
      >

        <ServiceCard service={service} />

      </div>

    ))
  }

</div>

    </section>

  )
}

export default Services