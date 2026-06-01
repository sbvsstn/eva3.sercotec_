import { useEffect, useState } from "react"
import ServiceCard from "./ServiceCard"
import Loader from "../ui/Loader"

function Services() {

  const [services, setServices] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {

    fetch("http://localhost:3000/services")

      .then(response => response.json())

      .then(data => {

        setServices(data)
        setLoading(false)

      })

  }, [])

  if (loading) {

    return <Loader />
  }

  return (

    <section className="container py-5">

      <div className="row">

        {
          services.map(service => (

            <ServiceCard
              key={service.id}
              service={service}
            />

          ))
        }

      </div>

    </section>

  )
}

export default Services